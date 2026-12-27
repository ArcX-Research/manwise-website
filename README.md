# manwise website

[manwise.dilate.co.ke](https://manwise.dilate.co.ke) shows how to install
[manwise](https://github.com/ArcX-Research/manwise) on macOS, Linux and Windows with WSL.

## Work locally

Use Node 22. Run each command in the website directory.

```sh
npm ci
```

```sh
npm run dev
```

Open [localhost:5174](http://localhost:5174/). Edit the commands in
`src/Page.tsx`. Use the tabs or arrow keys to change platforms. Each copy
icon copies one command. **Copy all** joins the commands with `&&`.

## Test and publish

```sh
npm test
```

```sh
npm run build
```

```sh
npm run preview
```

Vite builds the page with all three sets of commands in the HTML. A single
background lookup shows the release version and download counts from GitHub.
Select the count to see each platform. Linux and WSL use the same binaries.
Repeat downloads count.

Pull requests check the build. Pushing site changes to `main` deploys to
GitHub Pages. Documentation-only changes skip both workflows.
