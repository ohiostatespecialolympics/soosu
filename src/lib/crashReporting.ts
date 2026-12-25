/**
 * Crash reporting (Sentry, free Developer plan).
 *
 * Off by default. Nothing is loaded or sent until a DSN is set:
 *   1. Create a free project at sentry.io (platform: React).
 *   2. Put its DSN in the build env as VITE_SENTRY_DSN (Vercel / local .env.local).
 *   3. Rebuild and run `npm run cap:sync` for the iOS/Android apps.
 *
 * By default only the native apps report. Set VITE_SENTRY_ENABLE_WEB=true to
 * also report from the public website.
 *
 * This covers JavaScript errors in the app's web view, which is where almost
 * all of this app's code runs. Native (Swift/Kotlin) crashes would need
 * @sentry/capacitor, which pins @sentry/react to the version used here.
 *
 * Privacy: no IPs, cookies, emails or request bodies are sent (see scrubEvent).
 * If this is turned on, declare "Crash Data" (not linked to identity) in the
 * App Store privacy answers.
 */
import { Capacitor } from "@capacitor/core";
import type { ErrorEvent, EventHint } from "@sentry/react";

type SentryModule = typeof import("@sentry/react");

let sentry: Promise<SentryModule | null> = Promise.resolve(null);

export interface CrashReportingEnv {
  VITE_SENTRY_DSN?: string;
  VITE_SENTRY_ENABLE_WEB?: string;
  VITE_APP_VERSION?: string;
  PROD?: boolean;
}

export function shouldEnableCrashReporting(env: CrashReportingEnv, isNative: boolean): boolean {
  const dsn = env.VITE_SENTRY_DSN?.trim();
  if (!dsn || !env.PROD) return false;
  return isNative || env.VITE_SENTRY_ENABLE_WEB === "true";
}

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE = /\(?\b\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g;

function scrubText(text: string | undefined): string | undefined {
  return text?.replace(EMAIL, "[email]").replace(PHONE, "[phone]");
}

/** Strip anything that could identify a member before an event leaves the device. */
export function scrubEvent<T extends ErrorEvent>(event: T): T {
  if (event.user) event.user = event.user.id ? { id: event.user.id } : undefined;
  if (event.request) {
    delete event.request.cookies;
    delete event.request.data;
    delete event.request.headers;
    if (event.request.url) event.request.url = event.request.url.split(/[?#]/)[0];
  }
  if (event.message) event.message = scrubText(event.message);
  event.exception?.values?.forEach((v) => {
    v.value = scrubText(v.value);
  });
  event.breadcrumbs = event.breadcrumbs?.map((b) => ({ ...b, message: scrubText(b.message) }));
  return event;
}

export function initCrashReporting(env: CrashReportingEnv = import.meta.env): void {
  const isNative = Capacitor.isNativePlatform();
  if (!shouldEnableCrashReporting(env, isNative)) return;

  sentry = import("@sentry/react")
    .then((Sentry) => {
      Sentry.init({
        dsn: env.VITE_SENTRY_DSN,
        environment: isNative ? Capacitor.getPlatform() : "web",
        release: env.VITE_APP_VERSION || undefined,
        sendDefaultPii: false,
        // Errors only: no performance tracing or session replay.
        tracesSampleRate: 0,
        beforeSend: (event: ErrorEvent, _hint: EventHint) => scrubEvent(event),
      });
      return Sentry;
    })
    .catch(() => null);
}

/** Report an error caught by an error boundary or a try/catch. Safe to call when off. */
export function reportError(error: unknown, context?: Record<string, unknown>): void {
  void sentry.then((Sentry) => {
    Sentry?.captureException(error, context ? { extra: context } : undefined);
  });
}
