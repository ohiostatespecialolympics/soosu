import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import LoadingState from "@/components/app/LoadingState";
import { parseSeats } from "@/lib/member";
import { supabase } from "@/integrations/supabase/client";
import { useMemberSession } from "@/hooks/useMemberSession";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function MemberProfile() {
  const { user, profile, refreshProfile } = useMemberSession();
  const { toast } = useToast();
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    is_driver: false,
    can_drive_seats: "4",
  });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  const deleteAccount = async () => {
    setDeleting(true);
    const { data, error } = await supabase.functions.invoke("delete-account", { method: "POST" });
    if (error || !data?.deleted) {
      let description = error?.message || "Please try again.";
      const ctx = (error as { context?: Response } | null)?.context;
      if (ctx && typeof ctx.json === "function") {
        const body = await ctx.json().catch(() => null);
        if (body?.error) description = body.error;
      }
      setDeleting(false);
      toast({ title: "Could not delete account", description, variant: "destructive" });
      return;
    }
    await supabase.auth.signOut({ scope: "local" });
    toast({ title: "Your account has been deleted" });
    navigate("/");
  };

  useEffect(() => {
    if (!profile) return;
    setForm({
      full_name: profile.full_name || "",
      phone: profile.phone || "",
      is_driver: profile.is_driver,
      can_drive_seats: String(profile.can_drive_seats || 4),
    });
  }, [profile]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const name = form.full_name.trim();
    if (!name) {
      toast({ title: "Name is required", variant: "destructive" });
      return;
    }
    setSaving(true);
    const seats = form.is_driver ? parseSeats(form.can_drive_seats) : null;
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: name,
        phone: form.phone.trim() || null,
        is_driver: form.is_driver,
        can_drive_seats: seats,
        onboarding_complete: true,
        email: user.email ?? null,
      })
      .eq("user_id", user.id);

    if (!error && user.email) {
      await supabase
        .from("members")
        .update({ user_id: user.id, name })
        .is("user_id", null)
        .ilike("email", user.email);
    }

    setSaving(false);
    if (error) {
      toast({ title: "Could not save profile", description: error.message, variant: "destructive" });
      return;
    }
    await refreshProfile();
    toast({ title: "Profile saved" });
  };

  if (!profile) {
    return <LoadingState label="Loading your profile" className="py-16" />;
  }

  return (
    <div className="max-w-lg space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm text-muted-foreground">
          {profile.onboarding_complete
            ? "Update how club officers can reach you. Only officers can see your email and phone."
            : "Complete your profile to unlock the member portal."}
        </p>
      </div>

      <form onSubmit={save} className="bg-background border border-border rounded-lg p-5 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="full-name">
            Full name <span aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </Label>
          <Input
            id="full-name"
            className="min-h-11"
            autoComplete="name"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
            maxLength={120}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="profile-email">Email</Label>
          <Input id="profile-email" className="min-h-11" value={user?.email || ""} readOnly aria-readonly="true" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            className="min-h-11"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(614) 555-0100"
            maxLength={40}
          />
        </div>
        <div className="flex items-center justify-between rounded-md border border-border p-3">
          <div>
            <Label htmlFor="is-driver" className="text-sm font-medium">I can drive</Label>
            <p id="is-driver-help" className="text-xs text-muted-foreground">Show up as a driver for practice pickups.</p>
          </div>
          <Switch
            id="is-driver"
            aria-describedby="is-driver-help"
            checked={form.is_driver}
            onCheckedChange={(checked) => setForm({ ...form, is_driver: checked })}
          />
        </div>
        {form.is_driver && (
          <div className="space-y-1.5">
            <Label htmlFor="seats">Passenger seats available</Label>
            <Input
              id="seats"
              type="number"
              inputMode="numeric"
              className="min-h-11"
              min={1}
              max={12}
              value={form.can_drive_seats}
              onChange={(e) => setForm({ ...form, can_drive_seats: e.target.value })}
            />
          </div>
        )}
        <Button type="submit" disabled={saving} aria-busy={saving || undefined} className="w-full min-h-11">
          {saving ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span className="sr-only">Saving</span>
            </>
          ) : profile.onboarding_complete ? (
            "Save changes"
          ) : (
            "Finish setup"
          )}
        </Button>
      </form>

      <div className="border border-destructive/40 rounded-lg p-5 space-y-3">
        <div>
          <h2 className="text-base font-semibold">Delete account</h2>
          <p className="text-sm text-muted-foreground">
            This permanently deletes your account, profile, sign-ups, RSVPs and rides. It can't be undone.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button type="button" variant="destructive" className="w-full" disabled={deleting}>
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete my account"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete your account?</AlertDialogTitle>
              <AlertDialogDescription>
                Your account, profile, sport sign-ups, RSVPs and rides will be permanently deleted.
                Reimbursement records stay with the club treasurer. This can't be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={(e) => {
                  e.preventDefault();
                  deleteAccount();
                }}
                disabled={deleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete account"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
