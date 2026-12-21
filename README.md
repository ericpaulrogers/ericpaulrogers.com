# ericpaulrogers.com

Personal academic website of Eric Paul Rogers: research, teaching, scholarship and research resources.

The site is plain static HTML served by GitHub Pages, like [morrisite.org](https://github.com/ericpaulrogers/morrisite.org).
It was moved from WordPress.com in December 2026.

## Layout

- `index.html` – home page
- `<page-slug>/index.html` – one folder per page, keeping the WordPress addresses
  (e.g. `/publications-presentations-courses-taught/`) so existing links keep working
- `wp-content/uploads/…` – images and documents (CV, publication PDFs, family papers), at the same paths they had on WordPress
- `assets/base.css` – page layout; `assets/custom.css` – the site's own styling, carried over from WordPress

## Editing

Edit the HTML inside `<div class="entry-content">` on a page and commit; GitHub Pages republishes within a minute or two.
To add a document, put it under `wp-content/uploads/` (or a new `files/` folder) and link to it with a relative path.

## Domain

`CNAME` holds `ericpaulrogers.com`. DNS (at the registrar) points the apex at GitHub Pages' A/AAAA addresses
and `www` at `ericpaulrogers.github.io`. Keep the `_atproto` TXT record: it verifies the Bluesky handle.
