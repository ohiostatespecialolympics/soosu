import { useEffect, useState } from "react";
import { Loader2, Trophy } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useMemberSession } from "@/hooks/useMemberSession";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";
import LoadingState from "@/components/app/LoadingState";

type Sport = Tables<"sports">;

export default function MemberSports() {
  const { user } = useMemberSession();
  const { toast } = useToast();
  const [sports, setSports] = useState<Sport[]>([]);
  const [enrolled, setEnrolled] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    if (!user) return;
    setLoading(true);
    const [{ data: sportRows }, { data: enrollmentRows }] = await Promise.all([
      supabase.from("sports").select("*").eq("active", true).order("name"),
      supabase.from("sport_enrollments").select("sport_id").eq("user_id", user.id),
    ]);
    setSports(sportRows || []);
    setEnrolled(new Set((enrollmentRows || []).map((e) => e.sport_id)));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [user]);

  const toggle = async (sportId: string) => {
    if (!user) return;
    setBusyId(sportId);
    const sportName = sports.find((s) => s.id === sportId)?.name ?? "this sport";
    const isIn = enrolled.has(sportId);
    if (isIn) {
      const { error } = await supabase
        .from("sport_enrollments")
        .delete()
        .eq("user_id", user.id)
        .eq("sport_id", sportId);
      if (error) toast({ title: `Could not leave ${sportName}`, description: error.message, variant: "destructive" });
      else {
        setEnrolled((prev) => {
          const next = new Set(prev);
          next.delete(sportId);
          return next;
        });
        toast({ title: `You left ${sportName}` });
      }
    } else {
      const { error } = await supabase.from("sport_enrollments").insert({
        user_id: user.id,
        sport_id: sportId,
        status: "active",
      });
      if (error) toast({ title: `Could not enroll in ${sportName}`, description: error.message, variant: "destructive" });
      else {
        setEnrolled((prev) => new Set(prev).add(sportId));
        toast({ title: `You're enrolled in ${sportName}` });
      }
    }
    setBusyId(null);
  };

  if (loading) {
    return <LoadingState label="Loading sports" className="py-16" />;
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold">Sports</h1>
        <p className="text-sm text-muted-foreground">
          Enroll in the sports you want to volunteer with. This filters your schedule and messages.
        </p>
      </div>

      {sports.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-10 text-center text-sm text-muted-foreground">
          No sports have been set up yet. Check back soon.
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {sports.map((s) => {
            const isIn = enrolled.has(s.id);
            const busy = busyId === s.id;
            return (
              <li key={s.id} className="bg-background border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="flex items-center gap-2 font-medium text-base font-montserrat tracking-normal">
                    <Trophy aria-hidden="true" className="h-4 w-4 text-primary shrink-0" />
                    {s.name}
                  </h2>
                  {isIn && <Badge>Enrolled</Badge>}
                </div>
                {s.description && <p className="text-sm text-muted-foreground">{s.description}</p>}
                {s.season && <p className="text-sm text-muted-foreground">Season: {s.season}</p>}
                <Button
                  size="sm"
                  className="min-h-11 min-w-[6rem]"
                  variant={isIn ? "outline" : "default"}
                  disabled={busy}
                  aria-busy={busy || undefined}
                  aria-label={busy ? `Saving ${s.name}` : isIn ? `Leave ${s.name}` : `Enroll in ${s.name}`}
                  onClick={() => toggle(s.id)}
                >
                  {busy ? (
                    <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
                  ) : isIn ? (
                    "Leave"
                  ) : (
                    "Enroll"
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
