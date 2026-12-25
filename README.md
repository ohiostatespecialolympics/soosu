# Welcome!

## Tests

```sh
npm test          # run once
npm run test:watch
```

Tests live next to the code as `*.test.ts(x)` and run with Vitest in jsdom.

## Crash reporting

The app can send crash reports to [Sentry](https://sentry.io) (free Developer plan). It is off until a DSN is set:

1. Create a free Sentry project (platform: React) and copy its DSN.
2. Add `VITE_SENTRY_DSN=<your DSN>` to the build environment (Vercel project settings, or `.env.local` for local builds).
3. Rebuild and run `npm run cap:sync`.

Only the iOS and Android apps report by default. Set `VITE_SENTRY_ENABLE_WEB=true` to include the website. Emails, phone numbers, IP addresses, cookies and request bodies are stripped before anything is sent (`src/lib/crashReporting.ts`). When this is on, list "Crash Data" (not linked to the user) in the App Store privacy answers.

## Accessibility checklist for the member app (`/app`)

- Every button that shows only an icon has an `aria-label`.
- Decorative icons use `aria-hidden="true"`.
- Tap targets are at least 44×44 points (`min-h-11` / `h-11 w-11`).
- Loading spinners use `<LoadingState label="…" />` so VoiceOver announces them.
- Toggle-style choices (like RSVP) use `aria-pressed`.
- Text sizes are in `rem`; the iOS app follows the phone's Text Size setting (Dynamic Type) through `html.platform-ios` in `src/index.css`.
- Test with VoiceOver on a real iPhone and with Settings > Accessibility > Display & Text Size > Larger Text turned up.
