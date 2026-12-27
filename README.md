# manwise website

A single-page installer for the [manwise terminal](https://github.com/ArcX-Research/manwise), built with React, TypeScript and Vite.

## Develop

Use Node 22 and run these commands in the website directory.

```sh
npm ci
npm run dev
```

Open [localhost:5174](http://localhost:5174/). Until a stable release is available, the page links to the source build guide. After release, the installer selects the host platform when it can. Use the tabs or arrow keys to switch between macOS, Linux and Ubuntu on Windows via WSL.

Each copy icon copies the command beside it. **Copy all** joins the commands with `&&`. Browser clipboard access requires localhost or HTTPS.

## Build

```sh
npm run build
npm run preview
```

The build type-checks the source and writes the static site to `dist/`. The preview server prints its local URL.

On each page load, the site checks [latest.json](https://download.manwise.dilate.co.ke/latest.json) for a stable release. The macOS tab also checks that the [Homebrew formula](https://github.com/asheux/homebrew-tap) matches that version. The commands live in `src/main.tsx`. New versions appear without a website rebuild.

The site links to the guides on `main` after a stable release and to `frontier` before release. On Linux and Windows with WSL, the second command adds `~/.local/bin` to `PATH` for the current shell so you can start the program with `manwise`.

Select the download count to see the macOS total and the combined Linux and Windows (WSL) total. WSL uses the same binaries as Linux. Counts come from public GitHub releases and include repeat downloads. If GitHub is unavailable, the counter stays hidden.

## Publish

Pull requests check the build. Pushing to `main` deploys the site to
[manwise.dilate.co.ke](https://manwise.dilate.co.ke) through GitHub Pages.
