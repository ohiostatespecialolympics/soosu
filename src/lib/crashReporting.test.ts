import { describe, expect, it } from "vitest";
import type { ErrorEvent } from "@sentry/react";
import { scrubEvent, shouldEnableCrashReporting } from "./crashReporting";

describe("shouldEnableCrashReporting", () => {
  const dsn = "https://public@o0.ingest.sentry.io/0";

  it("stays off without a DSN", () => {
    expect(shouldEnableCrashReporting({ PROD: true }, true)).toBe(false);
    expect(shouldEnableCrashReporting({ PROD: true, VITE_SENTRY_DSN: "  " }, true)).toBe(false);
  });

  it("stays off in development builds", () => {
    expect(shouldEnableCrashReporting({ PROD: false, VITE_SENTRY_DSN: dsn }, true)).toBe(false);
  });

  it("is on for the native app and off for the website by default", () => {
    expect(shouldEnableCrashReporting({ PROD: true, VITE_SENTRY_DSN: dsn }, true)).toBe(true);
    expect(shouldEnableCrashReporting({ PROD: true, VITE_SENTRY_DSN: dsn }, false)).toBe(false);
    expect(
      shouldEnableCrashReporting({ PROD: true, VITE_SENTRY_DSN: dsn, VITE_SENTRY_ENABLE_WEB: "true" }, false),
    ).toBe(true);
  });
});

describe("scrubEvent", () => {
  it("removes emails, phone numbers, cookies and query strings", () => {
    const event = {
      type: undefined,
      message: "Failed for sam@example.com",
      user: { id: "u1", email: "sam@example.com", ip_address: "1.2.3.4" },
      request: {
        url: "https://soosu.org/app?token=abc#x",
        cookies: { a: "b" },
        headers: { Authorization: "x" },
        data: { phone: "614-555-0100" },
      },
      exception: { values: [{ type: "Error", value: "Bad phone (614) 555-0100" }] },
      breadcrumbs: [{ message: "signed in as sam@example.com" }],
    } as ErrorEvent;

    const out = scrubEvent(event);

    expect(out.message).toBe("Failed for [email]");
    expect(out.user).toEqual({ id: "u1" });
    expect(out.request).toEqual({ url: "https://soosu.org/app" });
    expect(out.exception?.values?.[0].value).toBe("Bad phone [phone]");
    expect(out.breadcrumbs?.[0].message).toBe("signed in as [email]");
  });
});
