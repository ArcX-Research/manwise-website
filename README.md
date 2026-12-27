# manwise website

A single-page installer for the [manwise terminal](https://github.com/ArcX-Research/manwise), built with React, TypeScript and Vite.

## Develop

Use Node 22 and run these commands in the website directory.

```sh
npm ci
npm run dev
```

Open [localhost:5174](http://localhost:5174/). The installer selects the host platform when it can. Use the tabs or arrow keys to switch between macOS, Linux and Ubuntu on Windows via WSL.

Each copy icon copies the command beside it. **Copy all** joins the commands with `&&`. Browser clipboard access requires localhost or HTTPS.

## Build

```sh
npm run build
npm run preview
```

The build type-checks the source and writes the static site to `dist/`. The preview server prints its local URL.

The macOS instructions use the Homebrew tap. Linux and Ubuntu on WSL share the [release installer](https://download.manwise.dilate.co.ke/install.sh). Keep the commands and footer version in `src/main.tsx` in sync with the [installation guide](https://github.com/ArcX-Research/manwise/blob/main/README.md#install) and [latest release](https://github.com/ArcX-Research/manwise/releases/latest).
