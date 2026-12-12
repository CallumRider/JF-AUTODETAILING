# JF Auto Detailing — Website maintenance update

**Date:** 30 November 2026

## Implemented

- Added client-confirmed service times to the pricing and services pages.
- Added the confirmed timing guide to the homepage service-price strip and FAQ.
- Added 1-step and 2-step paint-correction choices.
- Added 2-year, 3-year and 4-year ceramic-coating choices.
- Added Small / Medium / Large vehicle-size choices for both paint-correction and ceramic-coating packages, plus a “Not sure — please advise” option so customers do not have to guess.
- Added a package selector on the pricing page.
- Connected the selector to the booking form so selected package details are carried into the enquiry.
- Updated the booking form to show only the relevant package fields and include them in the prepared SMS.
- Kept the existing 50% deposit notice for paint correction / machine polishing and ceramic coating.
- Updated the project handoff and state files; corrected the legacy checklist warning so it no longer presents superseded business facts as current.

## Client-confirmed service timings

| Service | Timing |
|---|---|
| Exterior Valet | 1–1.5 hours |
| Interior Valet | 1–1.5 hours |
| Full Valet | 2–3 hours |
| Interior Detail | 2–3 hours |
| Seat / Floor Mat Extraction | Depends on condition and quantity |
| Engine Bay Detail | 20–30 minutes |
| Clay Bar Decontamination | 20–30 minutes |

## Still awaiting from the client

- Final price ranges for every service.
- Price ranges for every 1-step and 2-step paint-correction size combination.
- Price ranges for each ceramic-coating duration and vehicle-size combination.
- Time ranges for paint correction and ceramic coating.
- Any additional timing values for optional extras.
- Clear definitions/examples for Small, Medium and Large vehicle categories.

No missing prices or timings have been invented. Existing guide prices remain as previously supplied and are not represented as final size-specific package prices.

## Files changed

- `index.html`
- `services.html`
- `pricing.html`
- `booking.html`
- `faq.html`
- `about.html` (shared asset cache-busting update)
- `areas.html` (shared asset cache-busting update)
- `contact.html` (shared asset cache-busting update)
- `gallery.html` (shared asset cache-busting update)
- `reviews.html` (shared asset cache-busting update)
- `assets/css/style.css`
- `assets/js/script.js`
- `PROJECT-HANDOFF.md`
- `PROJECT-STATE.json`
- `PROJECT-MASTER-CHECKLIST.md`
- `PROJECT-FILE-INVENTORY.md` (regenerated)
- `EDITING-GUIDE.md`
- `LOGO-AND-COLOUR-NOTES.md`
- `REMOVE-UNUSED-ASSETS.txt`
- `UPDATE-NOTES-2026-11-30.md`
