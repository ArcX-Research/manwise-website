# manwise website

A single-page installer for the [manwise terminal preview](https://github.com/ArcX-Research/manwise/tree/feat/terminal), built with React, TypeScript and Vite.

## Develop

Use Node 22 and run these commands in the website directory.

```sh
npm ci
npm run dev
```

Open [localhost:5174](http://localhost:5174/). The installer selects the host platform when it can. Use the tabs or arrow keys to switch between macOS, Debian or Ubuntu, and Ubuntu on Windows via WSL.

Each copy icon copies the command beside it. **Copy all** joins the commands with `&&` so a failed step stops the sequence. Browser clipboard access requires localhost or HTTPS.

## Build

```sh
npm run build
npm run preview
```

The build type-checks the source and writes the static site to `dist/`. The preview server prints its local URL.

The installer and documentation links use the `feat/terminal` branch because it includes the interactive interface. Update the branch and version in `src/main.tsx` when the terminal ships. The site uses the JetBrains Mono font locally and makes no requests to GitHub until a link is opened.
