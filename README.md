# myrtlebeachdrone.co

Local site for Myrtle Beach Drone (New Roots Development, LLC), served by GitHub Pages at `https://myrtlebeachdrone.co/`.

- `index.html` is the home page: hero, drone picker, a card for each service, how it works, pilots, all questions and the quote form.
- Each service has its own page in a folder: `/homes-and-businesses/`, `/construction/`, `/open-wall-scans/`, `/3d-scans/`, `/thermal/`, `/farms-and-land/`, `/deer/`, `/ponds-and-docks/`.
- `site.css` and `site.js` are shared by every page. The font is inside `site.css`. No build step.
- The header, footer, quote form and photo credits repeat on every page. Change them on all pages together.
- The quote form mints an anonymous Wix visitor token and posts one submission to the Wix form "Local Site Inquiry", only when a visitor submits. The client id in `site.js` is public by design.
- `CNAME` binds the custom domain. Do not delete it; Pages drops the domain if it goes.
- `sitemap.xml` lists every page. Update `lastmod` when a page changes, and add new pages to it.
- Old links to sections of the one-page site (for example `/#thermal`) are sent to the new pages by a short script in the head of `index.html`.
- Copy rules: no em dashes, no employer names, no command counts, posted prices only as they appear in `nrd/canonical-figures.md`, Autodesk marks as adjectives followed by a noun. See the NRD project `nrd/conventions.md`.

Split from one page into separate pages on 2026-12-24. The one-page version is commit 2071168.
