import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Calendar, Car, Home, LogOut, MessageSquare, Trophy, UserRound, Shield, Menu, X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useMemberSession } from "@/hooks/useMemberSession";
import NotificationsBell from "@/components/admin/NotificationsBell";
import LoadingState from "@/components/app/LoadingState";
import { MEMBER_NAV, pageTitleFor } from "@/lib/member";

const NAV_ICONS = {
  "/app": Home,
  "/app/schedule": Calendar,
  "/app/sports": Trophy,
  "/app/rides": Car,
  "/app/messages": MessageSquare,
  "/app/profile": UserRound,
} as const;

export default function MemberLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const session = useMemberSession();
  const { user, profile, loading, portalAccess } = session;
  const [mobileOpen, setMobileOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const firstRender = useRef(true);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [loading, user, navigate]);

  // Name each screen and, after a tab change, move VoiceOver to the new screen
  // instead of leaving it on the link that was tapped.
  useEffect(() => {
    document.title = pageTitleFor(location.pathname);
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus();
  }, [location.pathname]);

  // Menu drawer (phones): focus moves into it when it opens and back to the
  // menu button when it closes. Escape closes it.
  useEffect(() => {
    if (mobileOpen) {
      wasOpen.current = true;
      closeButtonRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      const active = document.activeElement;
      // If a nav link changed the screen, focus is already on the new screen.
      if (!active || active === document.body || asideRef.current?.contains(active)) {
        menuButtonRef.current?.focus();
      }
    }
  }, [mobileOpen]);

  if (loading || !user) {
    return <LoadingState size="lg" label="Loading the member portal" className="min-h-screen bg-muted/30" />;
  }

  const needsOnboarding = profile && !profile.onboarding_complete;

  return (
    <div className="min-h-screen flex bg-muted/20">
      {mobileOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Hidden (not just off-screen) on phones when closed, so VoiceOver skips it. */}
      <aside
        id="member-menu"
        ref={asideRef}
        aria-label="Member menu"
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-background border-r border-border flex flex-col transition-[transform,visibility] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full max-lg:invisible lg:translate-x-0"
        }`}
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
          paddingLeft: "env(safe-area-inset-left)",
        }}
      >
        <div className="p-4 border-b border-border flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold">SOOSU Club</p>
            <p className="text-xs text-muted-foreground truncate">
              {profile?.full_name || user.email}
            </p>
          </div>
          <Button
            ref={closeButtonRef}
            variant="ghost"
            size="icon"
            className="lg:hidden h-11 w-11 shrink-0"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Member portal" className="flex-1 p-3 space-y-1">
          {MEMBER_NAV.map((item) => {
            const Icon = NAV_ICONS[item.to];
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={"end" in item ? item.end : undefined}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 min-h-11 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                  }`
                }
              >
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border space-y-2">
          {portalAccess && (
            <Button variant="outline" className="w-full justify-start min-h-11" onClick={() => navigate("/admin")}>
              <Shield aria-hidden="true" className="mr-2" /> Officer portal
            </Button>
          )}
          <Button
            variant="ghost"
            className="w-full justify-start min-h-11"
            onClick={async () => {
              await supabase.auth.signOut();
              navigate("/");
            }}
          >
            <LogOut aria-hidden="true" className="mr-2" /> Sign out
          </Button>
        </div>
      </aside>

      {/* While the phone menu is open, VoiceOver stays inside it. */}
      {/* The app draws edge to edge on iPhone, so keep the header clear of the notch and home bar. */}
      <div
        className="flex-1 flex flex-col min-w-0"
        aria-hidden={mobileOpen || undefined}
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
          paddingLeft: "env(safe-area-inset-left)",
          paddingRight: "env(safe-area-inset-right)",
        }}
      >
        <header className="min-h-14 border-b border-border bg-background flex items-center justify-between px-2 sm:px-4">
          <Button
            ref={menuButtonRef}
            variant="ghost"
            size="icon"
            className="lg:hidden h-11 w-11"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="member-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </Button>
          <p className="text-sm font-medium hidden sm:block">Member portal</p>
          <div className="ml-auto">
            <NotificationsBell userId={user.id} />
          </div>
        </header>

        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="flex-1 p-4 md:p-6 overflow-auto focus:outline-none"
        >
          {needsOnboarding && location.pathname !== "/app/profile" ? (
            <div className="max-w-lg mx-auto bg-background border border-border rounded-lg p-6 space-y-3">
              <h1 className="text-xl font-semibold">Welcome to SOOSU</h1>
              <p className="text-sm text-muted-foreground">
                Finish your profile so we can coordinate practices, rides, and reminders.
              </p>
              <Button className="min-h-11" onClick={() => navigate("/app/profile")}>Complete profile</Button>
            </div>
          ) : (
            <Outlet context={session} />
          )}
        </main>
      </div>
    </div>
  );
}
