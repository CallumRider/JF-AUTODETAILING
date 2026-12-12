# JF Auto Detailing — fixed update package

**Date:** 6 December 2026

## Packaging correction
- Removed the extra top-level `jf-autodetailing-work/` wrapper from the ZIP.
- Files now map directly to the repository root, so `index.html` can resolve `assets/css/style.css` and `assets/js/` correctly.
- Included `assets/js/site-config.js`, which the main script reads at startup.
- Bumped stylesheet and script query versions across all ten pages to force a fresh browser request.
- No image assets are removed or required to be deleted.

## Existing maintenance changes retained
- Service time estimates where client-confirmed.
- 1-step and 2-step paint correction options.
- 2-, 3- and 4-year ceramic coating options.
- Small, Medium, Large and “Not sure — please advise” vehicle-size options.
- Pricing-page package selector connected to the SMS booking enquiry.
- Missing specialist package prices and timings remain marked as to be confirmed.
