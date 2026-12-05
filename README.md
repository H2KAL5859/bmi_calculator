# BMI Calculator

A mobile-ready BMI calculator built with HTML, CSS, and JavaScript, and packaged for Android and iOS with Capacitor. BMI is a general screening measure, not a medical diagnosis.

## Development

Install dependencies and copy the web assets into the native projects:

```sh
npm install
npm run sync
```

The web app is in `www/`. The native Capacitor projects are in `android/` and `ios/`.

## Run and build

- `npm run android` runs the Android app and requires an Android SDK and a connected device or emulator.
- `npm run build:apk` builds the Android debug APK at `android/app/build/outputs/apk/debug/app-debug.apk`.
- `npm run ios` runs the iOS app and requires macOS with Xcode.

The original Flutter platform projects from this workspace were preserved in `android-flutter-backup/` and `ios-flutter-backup/`
yes.
 test after commiting at github