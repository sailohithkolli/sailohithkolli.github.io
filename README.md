# sailohithkolli.github.io

Personal portfolio for **Sai Lohith Kolli** — built with [Astro](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/), deployed to **GitHub Pages** via GitHub Actions. Zero hosting cost.

---

## Local development

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev      # starts http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves the built dist/ locally
```

---

## First-time deploy (one-time, ~5 minutes)

1. **Create the repo on GitHub.** Name it exactly `sailohithkolli.github.io` (so it becomes your *user site*, served at `https://sailohithkolli.github.io`).

2. **Push this folder up:**
   ```bash
   cd portfolio
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin git@github.com:sailohithkolli/sailohithkolli.github.io.git
   git push -u origin main
   ```

3. **Turn on GitHub Pages with Actions as the source:**
   - On GitHub → repo → **Settings** → **Pages**
   - Under **Build and deployment → Source**, pick **GitHub Actions**

4. The first push triggers the workflow in `.github/workflows/deploy.yml`. After ~90 seconds, your site is live at `https://sailohithkolli.github.io`.

Every subsequent push to `main` auto-deploys — no manual steps.

---

## Customizing content

All content lives in `src/components/*.astro`:

- `Hero.astro` — name, tagline, intro
- `About.astro` — bio paragraphs + tech stack icons. To use a real headshot, drop `headshot.jpg` into `public/` and uncomment the `<img>` line in this file.
- `Experience.astro` — Netline role + bullets
- `Projects.astro` — the three projects. Update `repo` and `demo` URLs as you ship each one; flip `status` from `'planned'` → `'in-progress'` → `'live'`.
- `Skills.astro` — skill groups + certifications
- `Contact.astro` — closing CTA

Resume PDF: put it at `public/Sai_Lohith_Kolli_SDE_Resume.pdf` so the **Resume** button in the nav works.

---

## Project status badges

The Projects section shows a colored dot next to each project:

| `status` | Color | Meaning |
|---|---|---|
| `'live'` | cyan | Public, deployed, working demo URL |
| `'in-progress'` | amber (animated) | Being built — repo exists, not yet deployed |
| `'planned'` | grey | Scaffolded only |

Update the `status` field in `Projects.astro` as you progress.

---

## Visual customization

- **Colors:** `tailwind.config.mjs` → `theme.extend.colors`. The signature cyan is `#64ffda`; the navy palette is in `colors.navy`.
- **Fonts:** Inter (body) + Fira Code (mono), loaded from Google Fonts in `src/layouts/Layout.astro`.
- **Section animations:** `.reveal` class triggers fade-in-on-scroll. Add to any element.

---

## Free hosting cheat sheet

| What | Where | Limit |
|---|---|---|
| Portfolio site | GitHub Pages | 100 GB bandwidth/mo, soft limit |
| Form submissions (optional, for a contact form) | Formspree free tier | 50/mo |
| Custom domain (optional) | Cloudflare Registrar (at-cost ~$10/yr `.dev`) | n/a |

You don't need a custom domain — `sailohithkolli.github.io` is fine for an SDE portfolio. If you do buy one later, add a `CNAME` file in `public/` containing your domain and point an `ALIAS` / `A` record at GitHub Pages IPs.

---

## Stack

- **Framework:** Astro 4 (static site generator, zero JS by default)
- **Styling:** Tailwind CSS 3
- **Fonts:** Inter, Fira Code (Google Fonts)
- **Animations:** CSS keyframes + IntersectionObserver
- **Deploy:** GitHub Actions → GitHub Pages
- **Cost:** $0/month
