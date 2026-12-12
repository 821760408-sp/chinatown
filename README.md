# chinatown

Personal website: portfolio, writing, and small web apps. Built with [Astro](https://astro.build),
deployed to GitHub Pages. See [PLAN.md](PLAN.md) for the roadmap.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Where things go

| What | Where |
|---|---|
| Site name, author, description | `src/lib/site.ts` |
| Regions (front door list, colours, status) and "What's new" | `src/data/regions.ts` |
| 2026 Music Retro entries | `src/content/music-2026/*.md` (intro/outro: `_intro.md`, `_outro.md`) |
| Full-year playlist links | `playlists` in `src/pages/music-2026/index.astro` |
| Blog posts | `src/content/writing/*.md` (or `.mdx`) |
| Portfolio projects | `src/content/projects/*.md` |
| Web apps | `src/pages/lab/<name>.astro`, then list it in `src/pages/lab/index.astro` |
| Design system (styles, components) | `src/styles/global.css`, `src/components/` — all shown at `/styleguide/` |
| Background tiles, images, favicon | `public/` |

### Adding a music entry

Copy `src/content/music-2026/anenon-dream-temperature.md`, rename it, fill in the frontmatter
(`title`, `artist`, `kind`, `order`, and any of `links.bandcamp / spotify / appleMusic / youtube`),
and write underneath. For a cover, put the image next to the file and set `cover: ./name.jpg`.

### Adding a region

Create `src/pages/<slug>/index.astro` using `<RegionLayout region="<slug>">`, then add an
entry (title, blurb, icon, status, theme colours) to `regions` in `src/data/regions.ts`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
to GitHub Pages. Pull requests build but don't deploy. The workflow sets the site URL and base
path automatically, so a custom domain needs no code changes.
