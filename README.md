# CTC Clean Tracker

## Tech Stacks

(info about tech stack here)

## Development

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production web app in `dist/`.
- `npm run preview` serves the production build locally.

npm & vite must be installed*

_notes_ `npm.cmd` might be needed on some Windows PCs; otherwise use `npm`.

`winget install OpenJS.NodeJS` on Windows
after install NodeJS
run `npm.cmd install -D vite`

## Zed Tasks

Zed task definitions are available in `.zed/tasks.json`:

Vite:

- **Vite: dev** - runs `npm run dev`
- **Vite: dev (npm.cmd)** - runs `npm.cmd run dev` (Windows-friendly variant)
- **Vite: build** - runs `npm run build`
- **Vite: preview** - runs `npm run preview`

Capacitor:

- **Capacitor: sync** - runs `npm run cap:sync` (build and sync both platforms)
- **Capacitor: sync Android** - runs `npx cap sync android`
- **Capacitor: sync iOS** - runs `npx cap sync ios`
- **Capacitor: open Android Studio** - runs `npm run cap:android`
- **Capacitor: open Xcode** - runs `npm run cap:ios`
- **Capacitor: run Android** - runs `npm run cap:run:android`
- **Capacitor: run iOS** - runs `npm run cap:run:ios`
- **Capacitor: doctor** - runs `npm run cap:doctor`

The app uses local browser storage and does not require a network connection for saved records. For a Capacitor wrapper, use `dist/` as the web asset directory and bundle all app assets with the native project.

View markup lives in `src/sections/`, shared structure in `src/index.html`, styles in `src/styles/`, and application startup/data integration in `src/main.js` and `src/app.js`.

## Mobile (Capacitor)

- `npm run cap:sync` builds the web app and synchronizes Android and iOS.
- `npm run cap:android` builds, syncs, and opens Android Studio.
- `npm run cap:ios` builds, syncs, and opens Xcode on macOS.

See [MOBILE_SETUP.md](MOBILE_SETUP.md) for prerequisites, emulator/device instructions, iOS cloud-build notes, and remaining manual setup.
