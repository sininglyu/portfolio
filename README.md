# Alex Lyu — Portfolio

A minimal, Notion-style portfolio built with [Astro](https://astro.build). Static HTML, almost no JavaScript, deploys to GitHub Pages automatically.

## Edit your content

Everything personal lives in `src/data/`:

| File | What's in it |
|---|---|
| `site.ts` | Name, school line, intro, contact email, links, photo |
| `projects.ts` | Project cards (`featured: true` shows on the Featured tab) |
| `skills.ts` | Skill groups and chips |

Files in `public/` are served as-is:
- `public/resume.pdf`: your resume (linked from "I am on")
- `public/photo.jpg`: your photo. Then set `photo: 'photo.jpg'` in `site.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy to GitHub Pages

1. Create a GitHub repo and push this project to the `main` branch.
   - Name it `<your-username>.github.io` to serve the site at `https://<your-username>.github.io/`.
   - Any other name serves it at `https://<your-username>.github.io/<repo-name>/`.
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and deploys. The site URL and base path are worked out from the repo name, so nothing needs editing.

### Custom domain (optional)

Add a `public/CNAME` file containing your domain (e.g. `alexlyu.dev`), set the domain under Settings → Pages, and change the workflow's `site` to `https://alexlyu.dev` and `base` to `/`.

## Structure

```
src/
  data/          ← your content
  components/    ← Block, Tabs, TabPanel, ProjectCard, Icon
  layouts/       ← Base.astro (<head>, metadata, global styles)
  pages/         ← index.astro (assembles the page)
  styles/        ← global.css (colors, font, resets)
```
