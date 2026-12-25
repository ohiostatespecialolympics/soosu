import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Bell, CheckCheck } from "lucide-react";

interface Notif { id: string; title: string; body: string | null; category: string | null; read_at: string | null; created_at: string; }

export default function NotificationsBell({ userId }: { userId: string }) {
  const [items, setItems] = useState<Notif[]>([]);

  const load = async () => {
    const { data } = await supabase
      .from("notifications").select("*").eq("user_id", userId)
      .order("created_at", { ascending: false }).limit(20);
    setItems((data as Notif[]) || []);
  };

  useEffect(() => {
    load();
    const ch = supabase
      .channel(`notif-${userId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, load)
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [userId]);

  const unread = items.filter(n => !n.read_at).length;

  const markAll = async () => {
    await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", userId).is("read_at", null);
    load();
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-11 w-11"
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        >
          <Bell aria-hidden="true" className="h-4 w-4" />
          {unread > 0 && (
            <span aria-hidden="true" className="absolute top-1 right-1 h-4 min-w-4 px-1 text-[10px] font-medium rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              {unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between p-3 border-b">
          <h2 className="text-sm font-semibold">Notifications</h2>
          {unread > 0 && (
            <Button size="sm" variant="ghost" className="min-h-11 text-xs" onClick={markAll}>
              <CheckCheck aria-hidden="true" className="h-3 w-3 mr-1" /> Mark all read
            </Button>
          )}
        </div>
        <div className="max-h-96 overflow-auto">
          {items.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-8">You're all caught up.</p>
          ) : (
            <ul>
              {items.map(n => (
                <li key={n.id} className={`p-3 border-b text-sm ${!n.read_at ? "bg-muted/30" : ""}`}>
                  <p className="font-medium text-sm">
                    {!n.read_at && <span className="sr-only">Unread: </span>}
                    {n.title}
                  </p>
                  {n.body && <p className="text-sm text-muted-foreground mt-0.5">{n.body}</p>}
                  <p className="text-xs text-muted-foreground mt-1">{new Date(n.created_at).toLocaleString()}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}