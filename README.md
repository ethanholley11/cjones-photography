# C Jones Photography

Static editorial photography website for **C Jones Photography** (Callum Jones) — Wedding & Portrait Photography (plus a separate Media & Travel division) based in Jersey, Channel Islands, and available for travel worldwide.

- **Live Site:** https://ethanholley11.github.io/cjones-photography/
- **Stack:** Hand-coded static HTML, CSS, and vanilla JavaScript (zero build step, zero monthly hosting fees).

## Pages
- `index.html` — Home (editorial wedding & portrait showcase, services, verified client reviews, about teaser)
- `weddings.html` — Wedding Photography & full curated story gallery + FAQs
- `portraits.html` — Portrait Photography (couples, engagements, family & editorial) + FAQs
- `media.html` — Travel, Content Creation & Short-Form Media (separate commercial & destination division)
- `about.html` — About Callum Jones & verified client reviews
- `enquire.html` — Enquiry form + direct contact links

## Adding New Photos
1. Export new photos as WebP at `480w`, `960w`, and `1440w` into `assets/img/`.
2. Add a `<figure class="photo-card" data-lightbox ...>` entry to `index.html`, `weddings.html`, `portraits.html`, or `media.html`.
3. Commit and push to `main` — GitHub Pages (or Cloudflare Pages) deploys automatically.

## Transferring to Callum's Own Account ($0/month)
1. In GitHub repo **Settings → Danger Zone → Transfer ownership**, transfer this repository to Callum's free GitHub account.
2. Either keep **GitHub Pages** enabled or connect the repo to **Cloudflare Pages** (free, unlimited bandwidth, custom domain support).
3. Optionally connect [Pages CMS](https://pagescms.org/) to manage photos from a browser login.
