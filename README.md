# Anton Zavidonov — portfolio

Static bilingual portfolio at <https://aazavid.github.io/>. No build step or application framework is required.

## Structure

- `index.html`: English page (`/`).
- `ru/index.html`: Russian page (`/ru/`).
- `css/blog.css`: shared layout, light/dark colors, responsive and reduced-motion styles.
- `js/main.js`: shared navigation and back-to-top behavior; no jQuery.
- `js/analytics.js`: existing Yandex.Metrika counter and settings.
- `img/foto_high.jpg`, `favicon.ico`: portrait and site icon.
- `robots.txt`, `sitemap.xml`: crawler configuration and canonical page URLs.

Bootstrap 5.3.3 CSS and JavaScript load from jsDelivr with integrity hashes. DM Sans loads from Google Fonts with a system-font fallback. Font Awesome 4.7 is served locally. Keep the font files and license headers with that stylesheet. No package installation is needed to deploy.

## Preview locally

Serve the repository root over HTTP so root-relative language links work. With Python 3 installed:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` and `http://127.0.0.1:8000/ru/`. Any static HTTP server works. Previewing can load the existing production analytics counter; block `mc.yandex.ru` in browser developer tools if needed.

## Editing and checks

Update both languages together, preserving section IDs and reciprocal language links. Keep the compact open-source section general: no PR lists, counts, or claims about acceptance. Public product links belong in project cards; private source links do not.

Before publishing:

1. Validate both HTML files with the W3C Nu HTML Checker (paste or upload the local files).
2. Check both pages at desktop and mobile widths, in light and dark mode. Test the mobile menu, language switch, section links, disclosures, and back-to-top link.
3. Check keyboard navigation and the skip link, reduced motion, the browser console, image loading, and external links. A successful HTTP response alone does not prove an external page still contains the intended content.
4. Run `node --check js/main.js`, `node --check js/analytics.js`, and `git diff --check`.

The portrait is above the fold, so it has explicit dimensions and high fetch priority rather than lazy loading. No generated assets are needed. Sitemap omits `lastmod` to avoid stale or invented update dates.

## GitHub Pages

The repository root is the publishable site. In repository **Settings → Pages**, use **Deploy from a branch** with `master` and `/ (root)` for branch-based deployment. Confirm the actual repository settings before changing them; they are not stored here. The HTML/assets also work with an existing Pages workflow that publishes this root.

After review and approval, merge into the configured publishing branch. GitHub Pages then serves `/` and `/ru/`; no Sites hosting configuration, custom build, or SPA routing is involved. Do not publish preview artifacts. Update canonical URLs, hreflang, Open Graph URLs, robots.txt, and sitemap.xml together if the site domain changes.
