import { useEffect, useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useMemberSession } from "@/hooks/useMemberSession";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";
import LoadingState from "@/components/app/LoadingState";
import {
  RSVP_OPTIONS,
  filterSchedule,
  formatTimeRange,
  pluralize,
  rsvpLabel,
  type RsvpStatus,
  type ScheduleFilter,
} from "@/lib/member";

type EventRow = Tables<"events"> & { sports?: { name: string } | null };

export default function MemberSchedule() {
  const { user } = useMemberSession();
  const { toast } = useToast();
  const [events, setEvents] = useState<EventRow[]>([]);
  const [rsvps, setRsvps] = useState<Record<string, RsvpStatus>>({});
  const [enrolledSportIds, setEnrolledSportIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<ScheduleFilter>("all");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = async () => {
    if (!user) return;
    setLoading(true);
    const today = format(new Date(), "yyyy-MM-dd");

    const [{ data: evs }, { data: myRsvps }, { data: enrollments }] = await Promise.all([
      supabase
        .from("events")
        .select("*, sports(name)")
        .gte("event_date", today)
        .order("event_date")
        .order("start_time"),
      supabase.from("event_rsvps").select("event_id, status").eq("user_id", user.id),
      supabase.from("sport_enrollments").select("sport_id").eq("user_id", user.id),
    ]);

    setEvents((evs as EventRow[]) || []);
    setRsvps(
      Object.fromEntries(
        ((myRsvps || []) as { event_id: string; status: string }[]).map((r) => [r.event_id, r.status as RsvpStatus])
      )
    );
    setEnrolledSportIds((enrollments || []).map((e) => e.sport_id));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [user]);

  const filtered = useMemo(
    () => filterSchedule(events, filter, rsvps, enrolledSportIds),
    [events, filter, rsvps, enrolledSportIds],
  );

  const setRsvp = async (eventId: string, status: RsvpStatus) => {
    if (!user) return;
    setSavingId(eventId);
    const { error } = await supabase.from("event_rsvps").upsert(
      { event_id: eventId, user_id: user.id, status },
      { onConflict: "event_id,user_id" }
    );
    setSavingId(null);
    if (error) {
      toast({ title: "Could not save RSVP", description: error.message, variant: "destructive" });
      return;
    }
    setRsvps((prev) => ({ ...prev, [eventId]: status }));
    toast({ title: `RSVP saved: ${rsvpLabel(status)}` });
  };

  if (loading) {
    return <LoadingState label="Loading schedule" className="py-16" />;
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Schedule</h1>
          <p className="text-sm text-muted-foreground">RSVP to practices and club events.</p>
        </div>
        <Select value={filter} onValueChange={(v) => setFilter(v as ScheduleFilter)}>
          <SelectTrigger className="w-[200px] min-h-11" aria-label="Show events">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All events</SelectItem>
            <SelectItem value="my-sports">My sports</SelectItem>
            <SelectItem value="going">I&apos;m going</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <p className="sr-only" aria-live="polite">
        {pluralize(filtered.length, "event")} shown
      </p>

      {filtered.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-10 text-center text-sm text-muted-foreground">
          No events match this filter.
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((e) => {
            const status = rsvps[e.id];
            const timeRange = formatTimeRange(e.start_time, e.end_time);
            const headingId = `event-${e.id}`;
            return (
              <li key={e.id}>
                <article aria-labelledby={headingId} className="bg-background border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 id={headingId} className="font-medium text-base font-montserrat tracking-normal">{e.title}</h2>
                      <div className="text-sm text-muted-foreground mt-1 space-y-0.5">
                        <p className="flex items-center gap-1">
                          <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          {format(parseISO(e.event_date), "EEEE, MMMM d, yyyy")}
                        </p>
                        {timeRange && (
                          <p className="flex items-center gap-1">
                            <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            {timeRange}
                          </p>
                        )}
                        {e.location && (
                          <p className="flex items-center gap-1">
                            <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            <span className="sr-only">Location: </span>
                            {e.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {e.event_type && <Badge variant="outline">{e.event_type}</Badge>}
                      {e.sports?.name && <Badge variant="secondary">{e.sports.name}</Badge>}
                    </div>
                  </div>
                  {e.description && <p className="text-sm text-muted-foreground">{e.description}</p>}
                  <div role="group" aria-label={`RSVP for ${e.title}`} className="flex flex-wrap gap-2">
                    {RSVP_OPTIONS.map((o) => (
                      <Button
                        key={o.value}
                        size="sm"
                        className="min-h-11 min-w-[5.5rem]"
                        variant={status === o.value ? "default" : "outline"}
                        aria-pressed={status === o.value}
                        disabled={savingId === e.id}
                        onClick={() => setRsvp(e.id, o.value)}
                      >
                        {o.label}
                      </Button>
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
