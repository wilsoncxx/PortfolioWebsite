# wilson.cxx

The portfolio of Wilson Cho, a software engineer in Singapore and Malaysia who builds full-stack products.

**Live:** https://wilsoncxx.github.io/

## Featured work

| Project | What it is | Live |
| --- | --- | --- |
| **Xponent** | Personal finance across brokers and currencies: net worth in USD, SGD and MYR, XIRR returns against ETFs, daily prices. | [xponent-f5bb9f.vercel.app](https://xponent-f5bb9f.vercel.app) · [demo](https://xponent-f5bb9f.vercel.app/demo) |
| **Spotter** | Business manager for personal trainers: trainees, packages, sessions, payments, expenses and reports. | [spotter-1f47e4.vercel.app](https://spotter-1f47e4.vercel.app) · [demo](https://spotter-1f47e4.vercel.app/demo) |
| **Weather App** (TaWES) | Weather and air quality for people living with asthma, with the GINA asthma control test. | [wilsoncxx.github.io/weather-app](https://wilsoncxx.github.io/weather-app/) · [source](https://github.com/wilsoncxx/weather-app) |

## Stack

React 19, Vite 7 and Tailwind CSS 4, with self-hosted Geist fonts and lucide icons. It is a single static page with no backend. Contact is a `mailto:` link, with Gmail and Outlook compose links and copy-to-clipboard for devices that have no email app set up.

```
index.html          the page, its metadata and the pre-paint theme script
404.html            the not-found page GitHub Pages serves for unknown paths
public/             favicons, social image, the résumé PDF, and service-worker.js (see below)
src/Components/     one file per section, plus the logo and shared heading
src/assets/         project screenshots, fingerprinted at build time
src/lib/contact.js  email, phone numbers, WhatsApp, LinkedIn, GitHub and the résumé path
```

## Develop

Requires Node 20.19+ or 22.12+.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build     # outputs dist/
npm run preview   # serves dist/
```

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main`: it installs, lints, builds and publishes `dist/` to GitHub Pages. `actions/configure-pages` supplies the site's base path and URL, so the same build works as a user site (`wilsoncxx.github.io`), a project site (`wilsoncxx.github.io/<repo>/`) or a custom domain, with no code change. Locally, `.env` sets `VITE_SITE_URL`, which the canonical link, Open Graph tags and structured data use.

**One-time setup:** in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

**Custom domain:** add it under **Settings → Pages → Custom domain**, create the DNS records GitHub lists there, then re-run the workflow so the canonical and social URLs pick up the new domain.

`public/service-worker.js` exists for one reason: the Weather App used to live at the root of `wilsoncxx.github.io` and registered a service worker there. Browsers that visited it fetch this file on their next visit; it clears the old caches and unregisters itself, so returning visitors see the portfolio instead of a cached Weather App. The portfolio itself registers no service worker.

## Editing content

- **Projects:** the `projects` array in `src/Components/ProjectsSection.jsx`. A project with `demoUrl` gets a **Try the demo** button that opens its shared demo account in one click (Xponent's and Spotter's `/demo`), and `signUpUrl` adds **Create an account**; without them the button is **Open live app**. Screenshots live in `src/assets/projects/` as 16:10 WebP at two widths, `<name>-960.webp` and `<name>-1600.webp`; the browser picks the smaller one on phones.
- **Experience and skills:** `timeline` and `skillGroups` in `src/Components/AboutSection.jsx`; the three facts under the hero are `facts` in `src/Components/HeroSection.jsx`.
- **Résumé:** export the PDF from Overleaf, save it over `public/ChoXuanXian_SoftwareEngineer_Resume.pdf` with the same name, and push. Every résumé button links to that file.
- **Contact details:** `src/lib/contact.js`.

## Brand

- **Name:** *wilson.cxx* reads the GitHub handle `wilsoncxx` as a file name. *cxx* is both Cho Xuan Xian's initials and the C++ source-file extension.
- **Mark:** a monoline *w* and a period, the point where the name becomes a file. `public/favicon.svg` is the master; `favicon.ico` (16 and 32 px), `apple-touch-icon.png` (180 px, full bleed) and `og-image.png` (1200 × 630) are rendered from it.
- **Colour:** ink `#0f1411` on paper `#fafaf7`, with one accent, mint `#2bd98f` (`#0a7a4f` for text on light backgrounds). Light and dark themes follow the system until a visitor chooses.
- **Type:** Geist for text, Geist Mono for labels and the wordmark.
