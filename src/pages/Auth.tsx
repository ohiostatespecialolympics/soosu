import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Capacitor } from "@capacitor/core";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { Provider } from "@supabase/supabase-js";
import {
  attachAuthDeepLinkListener,
  getAuthRedirectTo,
  isAuthCancelError,
  isGoogleSignInAvailable,
  signInWithOAuthProvider,
} from "@/lib/nativeAuth";
import logo from "@/assets/logo.png";

const isNative = Capacitor.isNativePlatform();
const showGoogle = isGoogleSignInAvailable();

export default function Auth() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    attachAuthDeepLinkListener();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate("/app");
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/app");
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: getAuthRedirectTo(),
        },
      });

      if (error) throw error;

      toast({
        title: "Check your email",
        description: "Confirm your account to get into My Club.",
      });
    } catch (error: any) {
      toast({
        title: "Couldn't create account",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
    } catch (error: any) {
      toast({
        title: "Couldn't sign in",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: Provider) => {
    setLoading(true);
    try {
      await signInWithOAuthProvider(provider);
    } catch (error: any) {
      // Closing the Apple or Google sheet isn't an error worth a red toast.
      if (isAuthCancelError(error)) return;
      toast({
        title: "Couldn't continue",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-12 px-4 bg-background border border-foreground/12 font-montserrat text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors";

  const oauthButtons = (
    <div className="space-y-2.5">
      <button
        type="button"
        className="w-full h-12 inline-flex items-center justify-center gap-2.5 bg-foreground text-background font-montserrat text-sm font-semibold hover:bg-foreground/90 transition-colors disabled:opacity-50"
        onClick={() => handleOAuthSignIn("apple")}
        disabled={loading}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.365 1.43c0 1.14-.415 2.21-1.164 3.03-.79.87-2.1 1.54-3.25 1.45-.14-1.12.41-2.3 1.15-3.1.79-.86 2.2-1.49 3.26-1.38zM20.48 17.14c-.58 1.33-.86 1.92-1.61 3.1-1.05 1.62-2.53 3.64-4.37 3.66-1.63.02-2.05-1.07-4.27-1.06-2.22.01-2.68 1.09-4.32 1.07-1.83-.02-3.23-1.84-4.28-3.46-2.93-4.52-3.24-9.82-1.43-12.63 1.28-1.99 3.3-3.15 5.2-3.15 1.93 0 3.15 1.06 4.75 1.06 1.56 0 2.51-1.07 4.76-1.07 1.69 0 3.48.92 4.75 2.51-4.17 2.29-3.5 8.26.82 9.97z" />
        </svg>
        Continue with Apple
      </button>
      {showGoogle && (
        <button
          type="button"
          className="w-full h-12 inline-flex items-center justify-center gap-2.5 border border-foreground/12 bg-background font-montserrat text-sm font-semibold text-foreground hover:bg-secondary transition-colors disabled:opacity-50"
          onClick={() => handleOAuthSignIn("google")}
          disabled={loading}
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Continue with Google
        </button>
      )}
    </div>
  );

  return (
    <div
      className="min-h-screen flex bg-background"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      {/* Photo panel — desktop */}
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[48%] flex-col justify-between overflow-hidden bg-foreground text-white">
        <img
          src="/community-so.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover scale-105 animate-ken-burns"
          style={{ objectPosition: "center 35%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
        <div className="film-grain absolute inset-0 opacity-40 pointer-events-none" />

        <div className="relative z-10 p-10 xl:p-12">
          <Link to="/" className="inline-flex">
            <span className="inline-flex items-center bg-white/95 px-3 py-2 shadow-sm">
              <img src={logo} alt="Special Olympics at Ohio State" className="h-9 w-auto" />
            </span>
          </Link>
        </div>

        <div className="relative z-10 p-10 xl:p-12 max-w-lg">
          <p className="font-montserrat text-[11px] tracking-[0.22em] uppercase text-white/65 mb-4">
            Member portal
          </p>
          <h1 className="font-display text-4xl xl:text-5xl font-medium leading-[1.1] tracking-[-0.02em]">
            Welcome to My Club
          </h1>
          <p className="mt-5 font-montserrat text-base text-white/75 leading-relaxed">
            Practices, rides, messages, and everything that keeps the chapter moving — in one place.
          </p>
        </div>
      </aside>

      {/* Form panel */}
      <div className="flex-1 flex flex-col">
        {!isNative && (
          <div className="px-5 sm:px-8 pt-5 sm:pt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-montserrat text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to website
            </Link>
          </div>
        )}

        <div className="flex-1 flex flex-col justify-center px-5 sm:px-10 xl:px-16 py-10 sm:py-12">
          <div className="w-full max-w-[400px] mx-auto">
            {/* Mobile brand */}
            <div className="lg:hidden mb-10">
              <Link to="/" className="inline-flex mb-8">
                <img src={logo} alt="Special Olympics at Ohio State" className="h-10 w-auto" />
              </Link>
              <p className="font-montserrat text-[11px] tracking-[0.22em] uppercase text-primary mb-3">
                Member portal
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.1]">
                My Club
              </h1>
              <p className="mt-3 font-montserrat text-sm text-muted-foreground leading-relaxed">
                Sign in for practices, rides, and chapter updates.
              </p>
            </div>

            <div className="hidden lg:block mb-10">
              <h2 className="font-display text-3xl font-medium tracking-[-0.02em]">
                {mode === "signin" ? "Sign in" : "Create account"}
              </h2>
              <p className="mt-2 font-montserrat text-sm text-muted-foreground">
                {mode === "signin"
                  ? "Pick up where you left off with the chapter."
                  : "Join the member portal — it only takes a minute."}
              </p>
            </div>

            {/* Mode toggle */}
            <div className="flex p-1 mb-8 bg-secondary" role="tablist" aria-label="Account mode">
              {(
                [
                  { id: "signin", label: "Sign in" },
                  { id: "signup", label: "Create account" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={mode === tab.id}
                  onClick={() => setMode(tab.id)}
                  className={`flex-1 h-10 font-montserrat text-sm font-semibold transition-colors ${
                    mode === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {oauthButtons}

            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center" aria-hidden>
                <span className="w-full border-t border-foreground/10" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background px-3 font-montserrat text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                  Or with email
                </span>
              </div>
            </div>

            <form
              onSubmit={mode === "signin" ? handleSignIn : handleSignUp}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label
                  htmlFor="auth-email"
                  className="block font-montserrat text-[11px] tracking-[0.14em] uppercase text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@osu.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="auth-password"
                  className="block font-montserrat text-[11px] tracking-[0.14em] uppercase text-muted-foreground"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={mode === "signup" ? 6 : undefined}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 bg-primary text-primary-foreground font-montserrat text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {loading
                  ? mode === "signin"
                    ? "Signing in…"
                    : "Creating account…"
                  : mode === "signin"
                    ? "Sign in to My Club"
                    : "Create account"}
              </button>
            </form>

            <p className="mt-8 font-montserrat text-xs text-muted-foreground leading-relaxed text-center lg:text-left">
              For chapter members, volunteers, and officers. Questions?{" "}
              <a href="mailto:contact@soosu.org" className="text-foreground underline underline-offset-2 hover:text-primary">
                contact@soosu.org
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
