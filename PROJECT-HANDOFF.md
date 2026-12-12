# JF Auto Detailing Website — Project Handoff

**Project status:** Functional static website preview under active refinement  
**Last documented:** 30 November 2026  
**Technology:** HTML, CSS and vanilla JavaScript  
**Build system:** None  
**Primary audience:** Customers in Marks Tey, Colchester and surrounding areas

---

## 1. What this project is

This is the website for **JF Auto Detailing**, a young drop-off car-valeting and detailing business operating from **Marks Tey, Essex**.

The site is designed to:

- present the business professionally;
- explain the exact services and prices;
- show real before-and-after work;
- let customers call, text or prepare a booking enquiry;
- support the future Google Business Profile;
- create a distinctive black, orange and silver identity based on the JF logo.

The website is completely static. There is no framework, package manager, database or build process. Every page can be edited directly.

---

## 2. Confirmed business facts

Use these facts as the source of truth unless the owner supplies an update.

- **Business name:** JF Auto Detailing
- **Founded:** 2024
- **Base:** Marks Tey, Essex
- **Phone:** 07718 823290
- **Contact model:** Phone call or normal SMS/text message
- **Do not use WhatsApp:** The owner does not currently use it
- **Service model:** Customers drop their car off and collect it after the work is completed
- **Hours:** Flexible and arranged with each customer
- **Normal deposit:** None
- **Machine polishing deposit:** 50%
- **Ceramic coating deposit:** 50%
- **Customer requirements:** Access to a hose tap and electrical plug
- **Weather:** Appointments may be rescheduled when conditions are unsuitable
- **Payment methods:** Cash or bank transfer
- **Insurance:** The business is not insured; never state “fully insured”
- **Reviews:** Genuine reviews will be collected after the Google Business Profile is active
- **Business email:** Not created yet

### Founder story

The owner started cleaning cars at 14 to earn money for a holiday with his grandad. This developed into a genuine passion for car care and became JF Auto Detailing. The strongest emotional part of the story is the satisfaction of returning a dirty vehicle looking, feeling and smelling fresh, then seeing the customer’s reaction.

---

## 3. Confirmed services and prices

Do not add services that are not in this list without approval.

### Main services and existing guide prices

| Service | Existing guide price | Confirmed working time |
|---|---:|---|
| Exterior Valet | £25 | 1–1.5 hours |
| Interior Valet | £25 | 1–1.5 hours |
| Full Valet | £40 | 2–3 hours |
| Interior Detail (Deep Interior Clean) | From £70 | 2–3 hours |
| Seat Extraction | £15 per seat | Depends on condition and number of seats |
| Floor Mat Extraction | £10 each | Depends on condition and number of mats |
| Engine Bay Detail | £20 | 20–30 minutes |
| Clay Bar Decontamination | From £30 | 20–30 minutes |
| Machine Polishing / Paint Correction | From £130 existing guide price | To be confirmed after vehicle assessment |
| Ceramic Coating — 2 year | From £110 existing guide price | To be confirmed after vehicle assessment |

### New package options supplied by the client

- Paint correction: **1-step** and **2-step** options.
- Each paint-correction option is available for **small, medium and large** vehicles.
- Ceramic coating: **2-year, 3-year and 4-year** options.
- Each ceramic-coating duration is available for **small, medium and large** vehicles.
- The size definitions have not yet been supplied. Do not invent vehicle examples or size cut-offs. The selectors also allow “Not sure — please advise” so customers can ask JF to confirm.
- Existing machine-polishing (£130+) and 2-year ceramic-coating (£110+) guide prices remain on the site, but must not be treated as confirmed prices for every new size/package combination.

### Values still awaited

- Final price ranges for every service and every paint-correction / ceramic-coating size combination.
- Confirmed time ranges for paint correction and ceramic coating.
- Any further time estimates for optional extras.

Until the client supplies these values, display **“To be confirmed”** or explain that JF will confirm after reviewing the vehicle. Never invent a price or duration.

### Optional extras

| Extra | Price |
|---|---:|
| Spray Sealant | £10 |
| Headlight Restoration | From £40 |
| Pet Hair Removal | From £15 |
| Excessive Mud / Sand Surcharge | From £10 |

### Offers

- First-time Full Valet: **£35 instead of £40**
- Refer a friend: **£5 off each friend**

Prices came from the latest client-supplied pricing sheet. Avoid inventing inclusions or guarantees beyond what the client supplied.

---

## 4. Brand and visual direction

### Brand personality

The intended personality is:

- professional but not corporate;
- confident without being overly formal;
- energetic and ambitious;
- performance-car inspired;
- clean, premium and visually bold;
- recognisably JF rather than a generic detailing template.

### Core colours

The main CSS variables are defined at the top of `assets/css/style.css`.

- Main orange: `#f58220`
- Bright orange: `#ff9d2e`
- Deep orange: `#c75a0b`
- Near black: `#050709`
- Dark panel: `#11161b`
- Raised panel: `#161c22`
- Silver: `#d8dde2`
- Main text: `#f4f6f8`
- Body text: `#c7ced5`

Use orange for emphasis, active states, borders and calls to action. Avoid flooding every element with orange.

### Typography

The current font stacks are deliberately local/system fonts so the site loads quickly:

```css
--display: Bahnschrift, "Arial Narrow", "Segoe UI", Arial, sans-serif;
--body-font: Aptos, "Segoe UI", Arial, sans-serif;
```

- Display font: headings, navigation, labels, buttons and prices
- Body font: paragraphs and longer explanatory text

Do not add an external font without considering performance and licensing.

---

## 5. Current file structure

```text
jf-autodetailing-work/
│
├── index.html
├── services.html
├── pricing.html
├── booking.html
├── gallery.html
├── reviews.html
├── about.html
├── areas.html
├── contact.html
├── faq.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── site-config.js
│   │   └── script.js
│   │
│   └── images/
│       ├── jf-mark-transparent.webp
│       ├── jf-mark-transparent.png
│       ├── favicon-jf.ico
│       ├── favicon-jf-16.png
│       ├── favicon-jf-32.png
│       ├── favicon-jf-180.png
│       ├── favicon-jf-512.png
│       ├── favicon-jf.svg
│       ├── hero-finish.webp
│       ├── interior-before.webp
│       ├── interior-after.webp
│       ├── van-before.webp
│       ├── van-after.webp
│       ├── suv-before.webp
│       ├── suv-after.webp
│       ├── ceramic-before.webp
│       └── ceramic-after.webp
│
├── PROJECT-HANDOFF.md
├── EDITING-GUIDE.md
├── LOGO-AND-COLOUR-NOTES.md
├── PROJECT-MASTER-CHECKLIST.md
├── PROJECT-FILE-INVENTORY.md
├── PROJECT-STATE.json
├── UPDATE-NOTES-2026-11-30.md
└── REMOVE-UNUSED-ASSETS.txt
```

The list above is the current working project structure. Legacy logo and favicon attempts were removed during the 30 November 2026 maintenance update; see the cleanup section for the removal record.

---

## 6. Page-by-page explanation

### `index.html` — Homepage

Purpose:

- make the strongest first impression;
- explain the Marks Tey drop-off model;
- show the `hero-finish.webp` hero image;
- summarise the main service categories;
- show an interactive van before/after comparison;
- explain the four-step booking process;
- highlight popular prices;
- introduce the founder story;
- finish with a direct booking call to action.

Main reusable sections/classes:

- `.hero`
- `.hero-grid`
- `.hero-media`
- `.rule-grid`
- `.compare`
- `.steps`
- `.price-strip`
- `.story-grid`
- `.cta-band`

### `services.html` — Services

Contains only the client-confirmed services. This is where service names, short descriptions and prices are presented in more detail.

When editing:

- do not add unconfirmed packages;
- keep “from” wording where the client supplied it;
- describe paint correction as 1-step and 2-step, each with small, medium and large vehicle options;
- describe ceramic coating as 2-, 3- and 4-year options, each with small, medium and large vehicle options;
- preserve the existing general guide prices, but do not assign them to new size/package combinations without confirmation;
- keep paint correction / machine polishing and ceramic coating linked to the existing 50% deposit rule;
- show confirmed service durations and clearly mark unconfirmed specialist timings.

### `pricing.html` — Pricing

Contains the complete current price list, optional extras and offers.

This page includes a responsive package selector for 1-step/2-step paint correction and 2-/3-/4-year ceramic coating, with small/medium/large vehicle sizes. Price and time fields remain “To be confirmed” until the client supplies the figures.

### `booking.html` — Booking enquiry

This is not a live calendar or instant booking system. It is an enquiry form that prepares an SMS message.

The customer enters:

- name;
- phone;
- vehicle;
- chosen service;
- paint-correction stage or ceramic-coating duration where relevant;
- vehicle size where relevant;
- optional extras;
- preferred date;
- preferred time;
- notes.

JavaScript then opens the device’s SMS app with a prewritten message to 07718 823290.

Important:

- do not describe the booking as instantly confirmed;
- paint correction / machine polishing and ceramic coating show the 50% deposit notice;
- package selections passed from `pricing.html` prefill the booking form;
- past dates are blocked in JavaScript;
- the package selector passes the selected stage/duration and vehicle size to the booking form;
- hidden conditional fields are made non-required until their relevant service is selected;
- desktop browsers may not handle `sms:` links as naturally as mobile devices.

### `gallery.html` — Results gallery

Contains real client-supplied before-and-after work:

- Mercedes interior;
- white van exterior;
- white SUV exterior;
- dark grey BMW ceramic coating.

The sliders use two overlapping images with a range input. The functionality is controlled by `[data-compare]` in `script.js`.

Keep before and after pairs matched exactly. Do not swap angles between unrelated photos.

### `reviews.html` — Reviews

No fake testimonials should be added. The current page explains that genuine reviews are coming once the official profile is active.

When reviews arrive:

- preserve the customer’s real wording;
- confirm permission to show names or photos;
- link to the Google Business Profile when available;
- do not invent star ratings.

### `about.html` — About JF

Tells the founder story and positions the owner’s age and ambition positively.

The story should feel personal and genuine, not like corporate filler.

### `areas.html` — Location and service area

Explains that customers drop vehicles off in Marks Tey and collect them later.

Do not revert this page to “mobile valeting.” The business may attract customers from Colchester and surrounding areas, but it operates from Marks Tey.

The exact private operating address is still required for Google verification and should not automatically be displayed publicly.

### `contact.html` — Contact

Provides phone/SMS contact and a simple SMS enquiry form.

No email should be displayed until a real business email exists.

### `faq.html` — Frequently asked questions

Covers:

- booking process;
- drop-off and collection;
- deposits;
- hose tap and plug access;
- weather rescheduling;
- accepted payment methods;
- service expectations.

The accordion behaviour is controlled in `script.js`.

---

## 7. Shared HTML structure

Every page uses the same general structure:

```html
<head>
  favicon links
  stylesheet
  site-config.js
  script.js
</head>
<body>
  skip link
  shared header/navigation
  page-specific main content
  mobile action buttons
  shared footer
</body>
```

Because there is no templating system, the header and footer are duplicated across all ten HTML pages. Any structural header/footer change must be applied to all ten files.

The active navigation item differs on each page using:

```html
class="active" aria-current="page"
```

---

## 8. Logo and favicon files

### Main header/footer logo

Current files:

```text
assets/images/jf-mark-transparent.webp
assets/images/jf-mark-transparent.png
```

- The HTML uses the WebP file.
- The PNG is retained as a higher-quality/source fallback.
- The logo is the orange sports car with integrated silver JF lettering supplied and approved by the user.
- It must be used in both header and footer.
- Do not replace it with earlier wordmarks or cropped logo attempts.
- CSS controls its displayed size; do not resize the actual source every time the layout changes.

Current CSS selectors:

```css
.logo-img
.footer-logo .logo-img
```

### Favicon

Current favicon direction: **orange JF initials**.

Files:

```text
favicon-jf.ico
favicon-jf-16.png
favicon-jf-32.png
favicon-jf-180.png
favicon-jf-512.png
favicon-jf.svg
```

The live HTML currently links to the ICO, 32px PNG and 180px Apple icon. Query-string versions are used to fight browser caching.

Favicons are heavily cached. When changing them:

1. replace all formats;
2. increment the `?v=` number in every HTML page;
3. hard-refresh or reopen the browser tab.

---

## 9. Image usage

### Live website images

```text
hero-finish.webp
interior-before.webp
interior-after.webp
van-before.webp
van-after.webp
suv-before.webp
suv-after.webp
ceramic-before.webp
ceramic-after.webp
```

### Intended mapping

| File | Usage |
|---|---|
| `hero-finish.webp` | Homepage hero |
| `interior-before.webp` | Mercedes interior before |
| `interior-after.webp` | Mercedes interior after and story image |
| `van-before.webp` | Van before |
| `van-after.webp` | Van after |
| `suv-before.webp` | SUV before |
| `suv-after.webp` | SUV after |
| `ceramic-before.webp` | BMW ceramic comparison before |
| `ceramic-after.webp` | BMW ceramic comparison after |

### Image rules

- Preserve original customer photos outside the website folder as backups.
- Use WebP for website delivery.
- Keep file sizes sensible, ideally around 80–250 KB for these dimensions.
- Use `loading="lazy"` below the fold.
- Hero image should be preloaded and use `fetchpriority="high"`.
- Always specify width and height attributes to reduce layout shift.
- Orange borders are intentional on the hero and comparison media.

---

## 10. CSS architecture

All styling lives in:

```text
assets/css/style.css
```

There is no Sass, Tailwind or component library.

### Important groups

1. Root design tokens
2. Reset/base typography
3. Shared layout containers and section spacing
4. Header and navigation
5. Buttons
6. Homepage hero
7. Service and pricing layouts, including service-time metadata and package selector
8. Before/after comparison sliders
9. Forms
10. FAQ accordions
11. Footer
12. Responsive media queries
13. Reduced-motion support

### Key responsive breakpoints

The stylesheet currently uses breakpoints around:

- 1100px
- 900px
- 640px

Check the bottom of `style.css` before adding more breakpoints. Avoid creating several overlapping rules for the same component.

### Design principles to preserve

- generous but controlled whitespace;
- strong alignment;
- orange as an accent, not a background everywhere;
- minimal rounded corners;
- softer, purposeful shadows;
- no generic “AI website” card grids where a ruled/open layout works better;
- accessible text contrast;
- natural transitions rather than exaggerated animation.

---

## 11. JavaScript architecture

### `assets/js/site-config.js`

This is the central business-data file.

It currently stores:

- business name;
- founding label;
- location;
- service area;
- phone display and link values;
- SMS URL;
- email placeholder;
- hours;
- payment methods;
- social media URLs;
- footer description.

Update shared details here before manually editing ten pages.

Current social handles/URLs:

- Instagram: `jf.auto.details`
- TikTok: `jf.autodetailing`
- Facebook: `JF.auto.detailing1`

These should still be manually confirmed by opening each profile.

### `assets/js/script.js`

Controls:

- replacing shared text from `site-config.js`;
- phone and SMS links;
- social links;
- automatic copyright year;
- mobile navigation;
- reveal-on-scroll animation;
- before/after sliders;
- FAQ accordions;
- minimum booking date;
- deposit notice logic;
- conditional booking fields for paint-correction stage, ceramic-coating duration and vehicle size;
- pricing-page package selector and booking-form prefill via query parameters;
- package selection details in booking SMS generation;
- booking SMS generation;
- contact SMS generation.

Do not remove `site-config.js` or load it after `script.js`, because `script.js` depends on `window.JF_SITE_CONFIG`.

---

## 12. Accessibility requirements

The current site includes:

- a skip-to-content link;
- semantic headings;
- labelled forms;
- visible focus outlines;
- button/link distinction;
- `aria-current` on active navigation;
- `aria-expanded` on menus and FAQ controls;
- accessible names for social icons;
- reduced-motion handling;
- contrast-focused body text.

When changing the design:

- do not remove visible keyboard focus;
- do not use colour alone to communicate meaning;
- keep text legible over dark backgrounds;
- keep mobile touch targets at least about 44px;
- preserve alt text that describes the actual image;
- test at 200% browser zoom.

---

## 13. Current booking system limitations

The booking system is deliberately simple and client-appropriate for now.

It does **not**:

- store enquiries;
- provide live availability;
- prevent double booking;
- send an email;
- process deposits;
- create calendar events;
- provide an admin dashboard;
- confirm a booking automatically.

It prepares an SMS. A future phase could connect it to a database, calendar and payment processor, but that should only happen after the owner confirms availability rules, service durations and workflow.

---

## 14. Google Business Profile plan

The project team—not the client—is responsible for creating and configuring the Google account and Business Profile.

Still required:

- preferred new Gmail address;
- recovery phone/email decisions;
- exact private operating address for verification;
- business verification;
- correct service-area setup;
- photos and services uploaded;
- website and booking links connected;
- direct review link added after verification;
- genuine reviews collected.

The public listing should reflect the real drop-off model. Do not claim a public storefront unless customers are genuinely permitted to visit it under Google’s rules and the owner confirms that setup.

---

## 15. Content rules and legal cautions

### Never publish

- “16 years in business”;
- “fully insured”;
- WhatsApp contact;
- mobile valeting at customers’ homes;
- fake customer reviews;
- unconfirmed statistics;
- unconfirmed services;
- card, Apple Pay or Google Pay acceptance;
- language designed to hide or avoid tax.

### Safe confirmed wording

- “Since 2024”
- “Based in Marks Tey”
- “Drop-off and collection”
- “Flexible times arranged directly”
- “Cash or bank transfer”
- “50% deposit required for machine polishing and ceramic coating”
- “Access to a hose tap and electrical plug is required”
- “Appointments may be rescheduled if the weather is unsuitable”

Legal pages are still required before a full launch:

- privacy policy;
- cookie information if analytics or non-essential cookies are added;
- booking/cancellation terms;
- deposit/refund terms.

---

## 16. SEO status

Basic page titles and meta descriptions exist.

Still to add before launch:

- canonical URLs;
- Open Graph metadata;
- social preview image;
- LocalBusiness structured data;
- sitemap.xml;
- robots.txt;
- final domain;
- Google Search Console;
- Google Analytics only if wanted and implemented lawfully;
- local keyword review after final copy approval.

Keep SEO natural. Do not repeat “car detailing Marks Tey” unnaturally in every paragraph.

---

## 17. Deployment and local development

### Run locally

The simplest approach is to open `index.html`, but a local server is better because it behaves more like hosting.

Examples:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

VS Code Live Server is also suitable.

### Hosting

The site can be hosted on:

- GitHub Pages;
- Netlify;
- Cloudflare Pages;
- any basic static host.

No server runtime is needed for the current version.

---

## 18. Git and update workflow

The owner prefers update ZIPs containing **only files that changed or were newly added**.

For every update:

1. change the minimum number of files;
2. create a delta ZIP;
3. preserve relative paths;
4. list every included path;
5. do not include unchanged files;
6. only provide a full-project ZIP when explicitly requested.

Example delta ZIP:

```text
assets/css/style.css
index.html
assets/images/new-photo.webp
```

The user can extract that over the project and replace matching files.

---

## 19. Legacy/unused image cleanup

The 30 November 2026 maintenance update removed the following unused legacy assets from the working project because they were not referenced by the live HTML:

```text
favicon-car-16.png
favicon-car-32.png
favicon-car-180.png
favicon-car-512.png
favicon-car.ico
favicon-car.svg
hero-ceramic.webp
jf-logo-2024.webp
jf-logo.png
```

Do not restore these to the live project unless a future design specifically needs them.

The following may be kept as source/reference assets even though the HTML uses the WebP version:

```text
jf-mark-transparent.png
favicon-jf-16.png
favicon-jf-512.png
favicon-jf.svg
```

Do not delete the current live files listed in Section 5.

---

## 20. Outstanding work

Highest-priority remaining items:

1. Re-check the approved header/footer logo at desktop, tablet and mobile widths during final QA.
2. Confirm all three social URLs.
3. Create the business email and Google account.
4. Obtain the private Marks Tey address for verification.
5. Set up and verify Google Business Profile.
6. Add genuine reviews when available.
7. Add legal/policy pages.
8. Final cross-browser and device testing.
9. Connect the final domain and hosting.
10. Decide whether the SMS enquiry system remains sufficient or needs a backend later.

---

## 21. Final QA checklist

Before publishing, test:

- every navigation link;
- every page at desktop, tablet and mobile widths;
- header logo and footer logo at each breakpoint;
- favicon after clearing cache;
- social links;
- telephone links;
- SMS links on iPhone and Android;
- booking form required fields;
- paint-correction / machine-polishing and ceramic-coating deposit notice;
- conditional package fields and pricing-page prefill;
- package selector validation and SMS detail inclusion;
- service-duration text against the latest client list;
- every before/after slider;
- keyboard navigation;
- FAQ buttons;
- image loading and layout shift;
- all prices against the approved price sheet;
- all claims against confirmed client facts;
- no old placeholders or false details remain.

---

## 22. Quick start for the next designer

1. Open `index.html` through a local server.
2. Read `assets/js/site-config.js` first.
3. Review the root variables and header/footer rules in `assets/css/style.css`.
4. Check all ten pages because the navigation and footer are duplicated.
5. Do not change business facts without approval.
6. Keep the current orange-JF favicon.
7. Keep the exact approved car-and-JF logo in header and footer.
8. Use only real client work photos.
9. Deliver changes as a delta ZIP only.



---

## 23. Latest client update — 30 November 2026

The website now displays the client-confirmed service durations for valets, interior detail, engine-bay detail and clay-bar decontamination. Extraction time is described as dependent on condition and quantity. Paint correction and ceramic-coating times remain unconfirmed.

The pricing page now has an interactive package selector:

- Paint correction: 1-step or 2-step; each with small, medium and large vehicle sizes.
- Ceramic coating: 2-year, 3-year or 4-year; each with small, medium and large vehicle sizes.

The selector passes its selection into the booking form, where the relevant conditional fields are shown and included in the prepared SMS. The existing 50% deposit notice remains in place for paint correction / machine polishing and ceramic coating.

Do not invent the missing data. The client still needs to provide final price ranges for all services and vehicle-size package combinations, time ranges for specialist correction/coating work, any extra timing values, and the definitions of small/medium/large vehicles. Existing general guide prices remain unchanged and are not automatically assigned to every new package combination.
