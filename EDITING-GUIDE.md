# JF Auto Detailing — Editing Guide

## Project basics

The website is a static multi-page site built with plain HTML, CSS and vanilla JavaScript. There is no framework, package manager, build step, database or locked website builder.

The ten pages are:

- `index.html` — homepage
- `services.html` — service descriptions and working times
- `pricing.html` — guide prices, package selector, extras and offers
- `booking.html` — SMS booking enquiry form
- `gallery.html` — before-and-after gallery
- `reviews.html` — reviews page
- `about.html` — business story
- `areas.html` — location and service area
- `contact.html` — contact details and SMS enquiry
- `faq.html` — frequently asked questions

## Where to edit things

- `assets/css/style.css` — colours, typography, spacing, responsive layouts, buttons, cards, forms, package selector and logo sizing
- `assets/js/script.js` — mobile navigation, reveal effects, before/after sliders, FAQ accordions, booking form behaviour, conditional package fields and SMS generation
- `assets/js/site-config.js` — phone number, SMS URL, social profile URLs, location and shared footer description
- `assets/images/` — website logo, favicons and real customer photos
- `PROJECT-HANDOFF.md` — current detailed project handoff and business rules
- `PROJECT-STATE.json` — current structured project facts and pending client values

## Logo and favicons

The approved logo is the orange sports car with silver JF lettering:

- `assets/images/jf-mark-transparent.webp` — logo used in the header and footer
- `assets/images/jf-mark-transparent.png` — high-quality PNG copy of the approved logo

The orange JF favicon set is:

- `favicon-jf.ico`
- `favicon-jf.svg`
- `favicon-jf-16.png`
- `favicon-jf-32.png`
- `favicon-jf-180.png`
- `favicon-jf-512.png`

Unused older logo and car-only favicon attempts were removed from the current working project during the 30 November 2026 maintenance update. Do not reintroduce them as live assets.

## Brand colours and typography

The current palette is defined in `:root` at the top of `assets/css/style.css`:

- Main orange: `#f58220`
- Bright orange: `#ff9d2e`
- Deep orange: `#c75a0b`
- Near black: `#050709`
- Dark panel: `#11161b`
- Raised panel: `#161c22`
- Silver: `#d8dde2`
- Main text: `#f4f6f8`
- Body text: `#c7ced5`

The site uses local/system font stacks for performance:

```css
--display: Bahnschrift, "Arial Narrow", "Segoe UI", Arial, sans-serif;
--body-font: Aptos, "Segoe UI", Arial, sans-serif;
```

Use orange for emphasis, borders and calls to action rather than flooding whole sections with it.

## Current services, prices and timings

Use `PROJECT-HANDOFF.md` and `PROJECT-STATE.json` as the source of truth. Current confirmed working times include:

- Exterior Valet and Interior Valet: 1–1.5 hours
- Full Valet and Interior Detail: 2–3 hours
- Engine Bay Detail and Clay Bar Decontamination: 20–30 minutes
- Seat and floor-mat extraction: depends on condition and quantity

Paint correction has 1-step and 2-step options, each for small, medium and large vehicles. Ceramic coating has 2-year, 3-year and 4-year options, each for small, medium and large vehicles.

Final price ranges, specialist-service times and vehicle-size definitions are still awaited. Do not invent these. Existing guide prices must not be presented as confirmed prices for every new size/package combination.

## Booking form behaviour

The booking page does not create an instant booking. It prepares a text message to JF.

- The customer selects a service.
- Paint correction reveals 1-step / 2-step and vehicle-size selectors.
- Ceramic coating reveals 2-year / 3-year / 4-year and vehicle-size selectors.
- The package selector on `pricing.html` can prefill these options on `booking.html`.
- The chosen package details are included in the prepared SMS.
- Paint correction / machine polishing and ceramic coating display the existing 50% deposit notice.

The site uses normal phone calls and SMS/text messages. Do not add WhatsApp. Bookings are agreed directly with JF; the site does not confirm availability or book a calendar slot.

## Editing and testing

1. Edit the relevant HTML page for content.
2. Edit `assets/css/style.css` for visual changes.
3. Edit `assets/js/script.js` for interactions.
4. Keep labels, keyboard focus states and mobile layouts accessible.
5. Check all ten pages after shared CSS or JavaScript changes.
6. Increment the `?v=` cache-busting value in the HTML references when changing shared CSS or JavaScript.
7. Test the package selector and verify that its selections appear in the booking SMS.
8. Compare every published price and business claim with the latest client-approved information.

Deliver changes as a delta ZIP unless a complete project archive is requested.
