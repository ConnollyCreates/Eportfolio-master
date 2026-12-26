# Gabriel Connolly · Field Notes

An editorial portfolio with a Wells Fargo portrait, a concise experience timeline and three illustrated project entries. The first screen pairs graduation and role focus with direct contact and résumé links.

## Run locally

Use Node 22.12+ and npm. Run `npm ci` in this directory, then choose a command.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server using the same page renderer as the build. |
| `npm run check` | Lint, build and validate all seven pages. |
| `npm run preview` | Serve the most recent local build. |

## Publishable files

Vite bundles the browser enhancements. React generates complete HTML during the build. Only `dist/` belongs on the web host. No application server or API keys are required. Production routes use trailing slashes.

- `/` contains the profile, experience, projects and contact details.
- `/work/{slug}/` has one permanent URL per case study.
- `/resume/` is a readable résumé with a one-page PDF download.
- The build emits `404.html`, `robots.txt` and `sitemap.xml`. A missing page should return HTTP 404.

Vercel preview builds with `VERCEL_ENV=preview` set the robots meta tag to `noindex`. The canonical host is [gabeconnolly.me](https://gabeconnolly.me/). The existing Speed Insights integration loads only on the production domain.

## Update the site

1. Edit the shared facts, project links, page titles and descriptions in `src/data/portfolio.js`. Update any short highlights in `src/Home.jsx`, the web résumé in `src/App.jsx` and the introduction in `src/components/Common.jsx` as needed.
2. Replace `static/Gabriel-Connolly-Resume.pdf` when the résumé changes. Keep the text selectable. Check every email and project link.
3. Keep deployable files in `static/`. Images use responsive WebP variants. The social image is `static/social.jpg` at 1200 × 630. Its description lives in `src/identity.js`. The bundled fonts include their license files.
4. Run `npm run check`. The verifier checks generated HTML, accessible image attributes, internal links, canonical URLs, structured data, preview indexing, sitemap entries, the PDF and the compressed bundle sizes.

## Browser checks

Test both narrow and wide viewports. Open the menu with a keyboard and close it with Escape. Check the résumé, PDF download, email fallback and navigation with JavaScript disabled. Advance the photo with the controls, then reverse direction with the arrow keys. Check that every caption matches its photo. Open the earlier Java work disclosure and each project link.

Read [the audience and content notes](PRODUCT.md) and [the design guide](DESIGN.md) before changing the page structure.
