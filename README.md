# Ritesh Jethani — Portfolio

A fully static personal portfolio (React + Vite, built with TanStack Start in static-export mode).
No backend, database, sign-in or paid service is used. The build produces plain HTML, CSS and
JavaScript files that GitHub Pages serves for free.

## Editing content

Everything shown on the site lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/profile.ts` | Name, headline, intro, about text, achievements, contact links, email, resume, portrait, intro video |
| `src/data/projects.ts` | Portfolio projects and every section of the project detail pages |
| `src/data/experience.ts` | Experience timeline (roles, companies, dates) |
| `src/data/skills.ts` | Skill cards |
| `src/data/services.ts` | Service cards |

Files such as images and PDFs go in `public/` and are referenced by their path inside it.

### Add a new project

1. Create a folder `public/projects/<your-project-slug>/` and put the screenshots in it.
2. Open `src/data/projects.ts`, copy an existing project block and edit it:
   - `slug` – lowercase words joined by dashes; becomes the page address `/projects/<slug>`
   - `thumbnail` – e.g. `"projects/<slug>/cover.jpg"`
   - `images` – e.g. `[{ src: "projects/<slug>/overview.jpg", alt: "Overview page" }]`
   - `videoUrl` – a YouTube, Vimeo or Google Drive link (or a video file in `public/`)
   - `githubUrl`, `excelDownloadUrl` – full links, or a file path in `public/`
3. Commit and push. The new project card and its detail page are created automatically.

Any field left empty shows a neat "coming soon" placeholder.

### Other common updates

- **Resume:** replace `public/resume.pdf` with your PDF (keep the same file name).
- **Portrait:** add `public/portrait.jpg` and set `portrait: "portrait.jpg"` in `profile.ts`.
- **Intro video:** set `introVideo.url` in `profile.ts`.
- **Tip:** keep images under ~300 KB (JPG or WebP, about 1600 px wide) so pages stay fast.

## Deploying to GitHub Pages (https://jethaniritesh.github.io)

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

One-time setup:

1. Create a **public** GitHub repository named exactly **`jethaniritesh.github.io`** under the
   `jethaniritesh` account and push this code to its `main` branch.
2. In the repository go to **Settings → Pages → Build and deployment** and set **Source** to
   **GitHub Actions**.
3. Push any change (or open **Actions → Deploy to GitHub Pages → Run workflow**).
4. After the workflow turns green, the site is live at https://jethaniritesh.github.io.

Every later push to `main` redeploys automatically. GitHub Pages and GitHub Actions are free for
public repositories.

If the site is ever hosted in a sub-folder instead (for example `https://user.github.io/my-repo/`),
add `SITE_BASE: /my-repo/` as an `env` value on the "Build static site" step and update `siteUrl`
in `src/data/profile.ts`.

## Running locally

Requires [Node.js 22+](https://nodejs.org) and [Bun](https://bun.sh).

```sh
bun install
bun run dev            # local preview
bun run build:static   # static site in dist/client (what GitHub Pages serves)
```

To preview the static build: `npx serve dist/client`.

## How the static build works

`bun run build:static` sets `STATIC_EXPORT=1`, which makes the build render every page to its own
`index.html` (so addresses like `/portfolio/` and `/projects/<slug>/` work on GitHub Pages without
any server rewrites), then adds `404.html` and `.nojekyll`. Nothing runs on a server afterwards.
