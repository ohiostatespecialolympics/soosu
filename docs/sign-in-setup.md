# Sign-in setup for the iPhone app

The code for Apple and Google sign-in is in `src/lib/nativeAuth.ts`. These are the values
that only an account owner can create. Nothing here is a secret that belongs in git except
the client IDs, which are public.

## 1. Supabase (Auth settings for project `rkhnnzqwigqvlmyxaqpl`)

- **Auth → URL Configuration → Redirect URLs:** add `com.jacobtartabini.soosuapp://auth/callback`
  so email confirmation links reopen the app.
- **Auth → Providers → Apple:** enabled, with `com.jacobtartabini.soosuapp` in **Client IDs**.
  Native iPhone sign-in only needs the bundle ID here.
- **Auth → Providers → Google:** enabled, with the Web client ID and secret from step 2, and both
  the Web and iOS client IDs in **Authorized Client IDs** (comma separated).
  Leave **Skip nonce checks** off; the app sends a nonce.

## 2. Google Cloud Console (APIs & Services → Credentials)

1. **OAuth consent screen:** app name SOOSU, support email, privacy policy URL, published (not "Testing",
   or only test users can sign in).
2. **OAuth client, type "Web application":** copy its client ID and secret into Supabase (step 1),
   and its client ID into `.env` as `VITE_GOOGLE_WEB_CLIENT_ID`.
3. **OAuth client, type "iOS",** bundle ID `com.jacobtartabini.soosuapp`: copy its client ID into
   `.env` as `VITE_GOOGLE_IOS_CLIENT_ID`.
4. Run `npm run cap:sync`. `scripts/sync-google-ios.mjs` writes the iOS client ID and its reversed
   URL scheme into `ios/App/App/Info.plist`. Commit that Info.plist change. Without the URL scheme,
   Google's SDK stops the app the moment someone taps "Continue with Google".
5. (Android, later) **OAuth client, type "Android":** package `com.jacobtartabini.soosuapp` and the
   SHA-1 of the signing key.

Until both client IDs are set, the app hides "Continue with Google" on iPhone and Android so
App Review never taps a button that can't work. The website is unaffected.

## 3. Apple Developer (the team that will publish the app)

- **Identifiers → App ID `com.jacobtartabini.soosuapp`:** turn on **Sign in with Apple**.
  The Xcode project already has the entitlement; signing team is currently `W7JK2Z8V9Z`.
  If the app is published under a different team, create the App ID there instead.
- Only for Apple sign-in on the **website or Android** (not needed for iPhone):
  a **Services ID** with return URL `https://rkhnnzqwigqvlmyxaqpl.supabase.co/auth/v1/callback`,
  and a **Sign in with Apple key** (.p8). Put the Services ID, Team ID, Key ID and generated secret in
  the Supabase Apple provider. The generated secret expires every 6 months.

## 4. Test on a device

- Apple: sign in with a new Apple ID once and pick "Hide My Email". The profile should open with
  the name Apple gave, not an email prefix.
- Google: sign in, sign out, sign in again with a different Google account.
- Close each sign-in sheet without finishing: no error should appear.
