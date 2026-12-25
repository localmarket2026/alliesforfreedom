# Allies for Freedom (`alliesforfreedom.org`)

Independent American history, historic preservation, and cultural heritage static website continuing the legacy of the 1999–2023 Harpers Ferry and abolitionist research archive curated by historian Jean Libby.

## Site Architecture

### Core & Editorial Pillars
- `index.html` — Broadsheet homepage uniting historic preservation, neighborhood history, cultural heritage, and the 1999–2023 legacy archive continuity band (plus the *Industrial Heritage & Adaptive Reuse* callout).
- `preservation.html` — Historic Homes & Preservation (building physics, wood sash window restoration, lime mortar, vintage energy retrofits, Historic Tax Credits).
- `neighborhoods.html` — History of Real Estate & American Neighborhoods (1846 Timbuctoo / North Elba land grants, architectural eras, 5-step property deed & Sanborn map guide).
- `heritage.html` — Community & Cultural Heritage (Storer College, Harpers Ferry, North Elba, Chatham-Kent, Culpeper County).
- `archive.html` — Searchable/filterable 1999–2023 Freedom Archive Directory.
- `about.html` — Editorial Mission & Archival Stewardship Charter.

### Preserved 1999–2023 Legacy URLs (Zero-404 Backlink Protection)
- `/opa.htm` — Osborne Perry Anderson (OPA) & *A Voice from Harper's Ferry*
- `/Niagara_Movement_photos.html` — 1906 Niagara Movement at Storer College & John Brown's Fort
- `/AfricanSurvival_Page.html` — African Survival, Black Allies & Free Black Border Communities
- `/Mary_Anne_Day_Brown_John_Brown_widow.html` — Mary Anne Day Brown (North Elba & California)
- `/hayward-shepherd.html` — Hayward Shepherd & the Harpers Ferry Depot (1859)
- `/harriet-newby-dear-husband.html` — Harriet Newby's 1859 "Dear Husband" Letters

### Deployment & Custom Domain (`alliesforfreedom.org`)
- **Cloudflare Pages / Netlify (Recommended for `_redirects`):** Connect this repository directly with root publish directory `/` and no build command. `_redirects` handles case-insensitive and legacy slug redirects automatically.
- **GitHub Pages:** Served directly from the `main` branch root (`/`). To point `alliesforfreedom.org` to GitHub Pages, add GitHub's `A` records (`185.199.108.153`–`185.199.111.153`) and `www` `CNAME` (`localmarket2026.github.io`) in your domain DNS, then set `alliesforfreedom.org` under **Settings → Pages → Custom domain**.
