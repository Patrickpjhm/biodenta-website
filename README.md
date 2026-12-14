# Biodenta Website

Static English-language website for Biodenta's Tapered Implant System and Dentaswiss CAD/CAM product lines.

## Editing workflow

1. Edit page content in the root-level HTML files.
2. Edit shared navigation or footer in `components/`.
3. Run the build script to inject shared components into every page:

   ```bash
   python3 scripts/build.py
   ```

4. Run the site checker:

   ```bash
   python3 scripts/check_site.py
   ```

5. Preview locally with:

   ```bash
   python3 serve.py
   ```

   Then open `http://127.0.0.1:3456/`.

## Directory structure

```text
assets/images/
├── brand/       Logos used by the website
├── company/     Manufacturing, office and team images
├── lifestyle/   Brand and hero photography
└── products/    Product photography and diagrams

assets/downloads/   Approved PDFs linked from downloads.html
incoming-downloads/ Local staging area for PDF review; ignored by Git

components/      Shared navigation and footer source files
assets/images/products/refs/  Selected REF-matched product images and source map
data/            Structured public product and compatibility data
scripts/         Build and validation scripts
Reference/       Internal source material; ignored and never deployed
internal/        Internal review documents; ignored and never deployed
```

## Content governance

- `biodenta-content.xlsx` and `biodenta-sitemap.xlsx` are internal working files and are not published.
- Technical, regulatory and clinical claims must be reviewed in `internal/claims-review.csv` before publication.
- Compatibility and availability must be confirmed against the current product catalog.
- Third-party names identify compatible systems only. Product pages should link to the compatibility and trademark notice on `compatible-systems.html`; verify exact system, connection, platform and product REF before adding a compatibility claim.
- Add product-specific technical documents through `downloads.html` when approved files are available; keep contextual links on the relevant product page.
- Only files under `assets/` should be referenced by public HTML pages.

## Public downloads

The seven planned public documents are listed on `downloads.html`. Their links
remain inactive until the approved PDF originals are placed in
`incoming-downloads/`, checked for the intended version and audience, and then
copied to `assets/downloads/`. Do not link a file in `reference/` or
`incoming-downloads/` directly. CAD libraries, platform-specific data and
distributor-only files are supplied individually rather than through a public
dealer portal.

## GitHub Pages

The production site is deployed from the `main` branch. Internal source materials and raw image libraries must not be committed.
