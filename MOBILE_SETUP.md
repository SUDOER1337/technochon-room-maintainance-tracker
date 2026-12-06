# Mobile setup (Capacitor)

This project keeps the existing Vite web app and wraps its production build in a
Capacitor native shell. The web app remains the source of truth; `android/` and
`ios/` contain only native project files and generated web assets.

- App name: `CTC Clean Tracker`
- Application ID / bundle ID: `com.ctccleantracker.app`
- Web build directory: `dist/`
- Capacitor config: `capacitor.config.ts`
- Capacitor version: 9.x

Change the application ID before publishing if `com.ctccleantracker.app` is not
the identifier you own. Changing it later changes the app identity in both
stores.

## Required development dependencies

### All platforms

- Node.js 22 or newer
- npm (included with Node.js)
- The project dependencies, installed with `npm install`

The Capacitor config is TypeScript, so `typescript` is already included as a dev
dependency.

### Android

- Android Studio (current version supported by Capacitor 9)
- Android SDK and SDK Platform Tools
- A Java JDK supplied by Android Studio, or JDK 21+
- An Android emulator or a physical device with USB debugging enabled

This Linux machine has Node.js and the Android project files, but no Java JDK,
Android SDK, emulator, or connected device. Android has therefore not been built
or run here.

### iOS

- macOS
- Xcode (current version supported by Capacitor 9)
- Xcode Command Line Tools
- CocoaPods only if a future plugin requires it; this project currently uses
  Swift Package Manager
- An iOS Simulator or a physical device

iOS was generated on Linux, but it cannot be compiled or tested without macOS
and Xcode. No iOS build or device test has been performed.

## Build the website

```bash
npm install
npm run build
```

The production output is written to `dist/`. The Capacitor native projects do
not use the Vite development server; they load that built output from inside the
app.

For normal browser development, continue using:

```bash
npm run dev
```

## Synchronize Capacitor

After web changes, copy the new build and update native dependencies:

```bash
npm run cap:sync
```

That script runs `npm run build` and then `cap sync`. To sync only one platform:

```bash
npm run build
npx cap sync android
npx cap sync ios
```

Run this again whenever the web app, Capacitor config, or Capacitor plugins
change.

## Open the Android project

```bash
npm run cap:android
```

That builds the web app, syncs Android, and opens the native project in Android
Studio. You can also open it directly:

```bash
npx cap open android
```

## Run on an Android emulator or device

From the command line, with an emulator running or a device connected:

```bash
npm run cap:run:android
```

Or open Android Studio with `npm run cap:android`, select a target, and press
Run.

For a release build, create a signing key and configure signing in
`android/app/build.gradle`, then build a signed AAB/APK from Android Studio or
with:

```bash
cd android
./gradlew bundleRelease
```

Do not commit keystores or signing passwords.

## Prepare an iOS build

### On macOS

```bash
npm run cap:ios
```

That builds the web app, syncs iOS, and opens the Xcode workspace/project. In
Xcode:

1. Select the `App` target.
2. Set your Apple Developer Team and a unique bundle identifier if needed.
3. Select a simulator or connected device.
4. Press Run.
5. Use Product > Archive for App Store or TestFlight distribution.

To run from the command line instead:

```bash
npm run cap:run:ios
```

### Without a Mac / with cloud build infrastructure

The iOS project can be kept in the repository and synchronized from Linux:

```bash
npm run build
npx cap sync ios
```

Building and signing require macOS tooling. Options include a macOS CI runner
(GitHub Actions, Bitrise, Codemagic, or similar) or a cloud mobile build
service. A typical pipeline installs Node.js and Xcode tooling, runs
`npm ci`, runs `npm run build && npx cap sync ios`, then builds the Xcode
workspace and exports an IPA with your signing credentials.

Signing certificates, provisioning profiles, App Store Connect API keys, and
passwords must be stored in the CI provider's secret manager, never in this
repository. No iOS build has been run from this environment.

## Remaining manual setup

- [ ] Install a Java JDK and Android SDK, then confirm the Android project
      builds and launches on an emulator or physical device.
- [ ] Build and test iOS on macOS or macOS CI. No Apple build environment is
      available here.
- [ ] Replace the default native app icons and splash screens with approved
      branding. The web icon lives at `src/public/icon.png` and the shared source
      icon at `assets/icon.png`; native icon sets have not been generated.
- [ ] Set the final application ID/bundle ID if `com.ctccleantracker.app` is not
      the intended identifier.
- [ ] Configure Android signing and iOS Team/provisioning before distribution.
- [ ] Verify camera/photo attachment behavior on real devices. The inputs accept
      `image/*`; iOS permission descriptions are present in
      `ios/App/App/Info.plist`.
- [ ] Verify the Android hardware back button. It now returns through the app's
      view history and closes the app when there is no previous view.
- [ ] Verify keyboard and safe-area behavior on notched devices and in
      landscape.
- [ ] Verify `window.print()` for the report screen in the native WebView. Native
      WebView printing was not tested and may require a dedicated print/share
      plugin.
- [ ] Confirm that device-local storage is acceptable. Records use WebView
      `localStorage`, so clearing app data or reinstalling removes them. There is
      still no sync between devices or users.
- [ ] If a remote API is added later, use HTTPS and configure Capacitor network
      settings explicitly. No production API URL or secret is hardcoded in this
      project.

## Compatibility notes

- The app has no server, API client, authentication layer, or URL router. It is
  fully client-side and stores records in `localStorage`.
- Navigation is local state; hash URLs were added so the Android hardware back
  button can return to earlier views.
- The viewport already uses `viewport-fit=cover`. Safe-area padding now covers
  the top bar, page content, footer, and fixed mobile navigation.
- Mobile form controls use a 16px font size to prevent iOS focus zoom, and
  focused fields have scroll margin so the keyboard is less likely to hide them.
- Android uses `adjustResize` for keyboard handling.
- Image attachments are previewed locally only. Existing behavior does not save
  uploaded images with inspection or issue records.
- The existing web build, development server, and local storage data layer are
  unchanged apart from navigation history and mobile layout adjustments.
