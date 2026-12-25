// Deletes the signed-in user's own account (App Store guideline 5.1.1(v)).
//
// The caller can only delete themselves: the user id comes from their JWT,
// never from the request body.
//
// What goes:
//   * the auth account, which cascades to profile, sport enrollments, RSVPs,
//     rides offered, ride seats, announcements authored and roles
//   * in-app notifications and officer position assignments
//   * task assignments are cleared (the tasks themselves stay for the club)
//
// What stays (club financial records): reimbursement requests, budgets and
// their receipts, which the treasurer may need to keep.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Missing auth" }, 401);

    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const userClient = createClient(url, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user) return json({ error: "Unauthorized" }, 401);

    const admin = createClient(url, serviceKey);

    // Don't let the last admin lock the club out of its own tools.
    const { data: isAdmin } = await admin.rpc("has_role", { _user_id: user.id, _role: "admin" });
    if (isAdmin) {
      const { count } = await admin
        .from("user_roles")
        .select("user_id", { count: "exact", head: true })
        .eq("role", "admin");
      if ((count ?? 0) <= 1) {
        return json(
          { error: "You're the only admin. Make another officer an admin before deleting your account." },
          409,
        );
      }
    }

    // Rows that point at the user without a foreign key.
    const cleanup = await Promise.all([
      admin.from("notifications").delete().eq("user_id", user.id),
      admin.from("user_exec_positions").delete().eq("user_id", user.id),
      admin.from("tasks").update({ assigned_to: null }).eq("assigned_to", user.id),
    ]);
    const cleanupError = cleanup.find((r) => r.error)?.error;
    if (cleanupError) return json({ error: cleanupError.message }, 500);

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) return json({ error: deleteError.message }, 500);

    return json({ deleted: true });
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
});
