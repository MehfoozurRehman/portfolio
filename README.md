# Mehfooz-ur-Rehman

[Live portfolio](https://mehfooz-ur-rehman.web.app) with an illustrated timeline and seven case studies.

## Run locally

Use Node.js 24 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost on port 5187](http://127.0.0.1:5187). The dev server rebuilds on changes to `src/`, `assets/` and `fonts/`.

## Edit and verify

- Edit the timeline in `src/life.mjs` and project data in `src/content.mjs`. The page templates start in `src/studio.mjs`.
- Run `pnpm test` to build the site and check links, responsive layouts, demos and motion in a headless browser. It uses Microsoft Edge on Windows by default. Set `CHROME_PATH` to another Chromium executable if needed. Test screenshots go to `shots/`.
- Run `pnpm generate:cv` with [uv](https://docs.astral.sh/uv/) installed to regenerate the PDF in `assets/`. The PDF is checked in, so regular builds only need Node.js.

## Publish

`pnpm build` recreates `dist/` from the source files. Run `pnpm preview` to serve that build on port 5187 after stopping the dev server.

GitHub Actions builds and deploys pushes to `main` to Firebase Hosting. For a manual production deployment, sign in with the Firebase CLI and run `pnpm run deploy`. Only `dist/` is served.
