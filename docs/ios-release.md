# iOS release checklist (SOOSU)

The iOS project in `ios/App` is set up for Xcode 26 (iOS 26 SDK), which App Store Connect requires for new uploads.

## Check before the first archive

| Setting | Where | Value now | What to put |
| --- | --- | --- | --- |
| Signing team | Xcode > App target > Signing & Capabilities | `W7JK2Z8V9Z` | Already set: the same Apple Developer team as the Arlo and DSP apps. Make sure you're signed in to that account in Xcode > Settings > Accounts |
| Bundle ID | `capacitor.config.ts` `appId` and `PRODUCT_BUNDLE_IDENTIFIER` | `com.jacobtartabini.soosuapp` | Keep it, or change both together **before** creating the app in App Store Connect. It can't change after the first upload. |
| Google iOS client ID | `.env` `VITE_GOOGLE_IOS_CLIENT_ID` | empty | iOS OAuth client ID from Google Cloud; `npm run cap:sync` writes it into Info.plist |
| Sign in with Apple | Apple Developer > Identifiers > the App ID | entitlement is in `App.entitlements` | Turn on the Sign in with Apple capability for the App ID |

## Each release

1. Bump `MARKETING_VERSION` (e.g. 1.0.1) for a new App Store version, and always bump `CURRENT_PROJECT_VERSION` (build number) for every upload.
2. `npm install`, then `npm run cap:sync`, then `cd ios/App && pod install`.
3. Open `ios/App/App.xcworkspace` in Xcode 26, pick "Any iOS Device (arm64)", Product > Archive, then Distribute App > App Store Connect.

## Already set in the project

- Deployment target iOS 15.0 (Capacitor 8 minimum).
- `UIRequiredDeviceCapabilities` = `arm64`.
- `ITSAppUsesNonExemptEncryption` = false (the app only uses HTTPS and system crypto), so no export compliance question on each upload.
- Camera and photo library usage strings, used by the photo upload fields.
- `PrivacyInfo.xcprivacy` app privacy manifest. Keep it in line with the App Privacy answers in App Store Connect.
- One 1024x1024 app icon with no transparency (Xcode generates the other sizes).
- iPhone and iPad are both enabled (`TARGETED_DEVICE_FAMILY = 1,2`), so App Store Connect will ask for iPad screenshots. Set it to `1` if the app should be iPhone only.
- Script sandboxing is off on purpose, because the CocoaPods build phases need it off. If Xcode offers "Update to recommended settings", leave `ENABLE_USER_SCRIPT_SANDBOXING` set to No.
