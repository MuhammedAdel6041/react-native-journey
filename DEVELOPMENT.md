# Android development

Keep an Android emulator running, then build and install the development client:

```sh
npm run android
```

The Android script respects `JAVA_HOME` (or `JAVA_HOME_17_X64`). On Arch Linux,
when neither is set, it uses `/usr/lib/jvm/java-17-openjdk` if installed to avoid
running Gradle with the system Java 27. It also detects the Android SDK in the
standard Linux, macOS, or Windows location; `ANDROID_HOME` takes precedence.

After the first successful build, JavaScript changes only need Metro:

```sh
npm start -- --dev-client
```

Press `a` to open the installed development client, then `j` once the app loads
to open React Native DevTools. Use the Components tab to inspect props and state.
Open the development client rather than Expo Go.

Rebuild with `npm run android` after installing native modules or changing native
app configuration. The first build downloads Android build tools and dependencies.
