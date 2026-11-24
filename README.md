# React Native Journey

`master` is the reusable starter for this learning repository. Each `project/*` branch is an independent app that starts from the starter. The entry point is `index.ts`, which registers the single screen in `App.tsx`.

## Install and run

Use Node.js 22 and npm. Install the versions recorded in the lockfile, then start Expo.

```sh
npm ci
npm start
```

Press `a` for Android, `i` for the iOS Simulator on macOS, or `w` for web. You can also run `npm run android`, `npm run ios`, or `npm run web` directly. The starter screen follows the system color scheme. Press **Count a press** to check that the counter updates, then change your device or browser appearance to check the dark theme.

## Add UI components

Button and Text are already in `components/ui/`. Add components one at a time on your learning branch. For example:

```sh
npx @react-native-reusables/cli@latest add card --styling-library nativewind
```

The CLI copies component source into your project and installs any dependencies it needs. Review the generated files and import them through `@/components/ui`. The shared `cn()` helper lives in `lib/utils.ts`. When editing theme colors, keep the CSS tokens in `global.css` and the TypeScript values in `lib/theme.ts` in sync. The root `PortalHost` lives in `App.tsx`.

## Start a learning project

Finish or save your current branch's work before switching. Update the starter from its upstream branch and create your project from there.

```sh
git switch master
git pull --ff-only origin master
git switch -c project/my-new-project
npm ci
```

Use `git branch --list 'project/*'` to list local projects. Switch to one with `git switch project/goal-tracker` and run `npm ci` to install that branch's dependencies. Keep project work on its own branch and reserve `master` for shared starter improvements. Never merge learning branches into `master`.

## Validate the starter

```sh
npm run typecheck
npm run lint
npx expo install --check
npx expo-doctor@latest
npx @react-native-reusables/cli@latest doctor
npx expo export --platform android --platform web
```

Reusables Doctor checks for an Expo Router root layout and a navigation theme named `NAV_THEME`. This starter registers its root through Expo's standard entry point, mounts `PortalHost` in `App.tsx`, and uses a standalone theme in `lib/theme.ts`.
