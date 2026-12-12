# JF Auto Detailing — Master Project Checklist

**Last updated:** 30 November 2026  
**Current source of truth:** `PROJECT-HANDOFF.md` and `PROJECT-STATE.json`  
**Project type:** Static multi-page website built with HTML, CSS and vanilla JavaScript

---

## 1. Confirmed business information

- [x] Business name: JF Auto Detailing
- [x] Founded: 2024
- [x] Base: Marks Tey, Essex
- [x] Service area: Colchester and surrounding areas
- [x] Service model: customer drop-off and collection
- [x] Contact: phone call or normal SMS/text message
- [x] WhatsApp is not used
- [x] Working times are flexible and arranged directly
- [x] Payment methods: cash or bank transfer
- [x] Customer needs access to a hose tap and electrical plug
- [x] Weather-related rearrangements may be needed
- [x] Existing deposit rule: 50% for machine polishing / paint correction and ceramic coating
- [x] Do not claim 16 years in business, fully insured status or mobile valeting

## 2. Current website pages

- [x] `index.html` — homepage
- [x] `services.html` — service descriptions and durations
- [x] `pricing.html` — guide prices, package selector, extras and offers
- [x] `booking.html` — SMS booking enquiry form
- [x] `gallery.html` — before-and-after gallery
- [x] `reviews.html` — reviews page
- [x] `about.html` — founder story
- [x] `areas.html` — location and service area
- [x] `contact.html` — phone/SMS contact and enquiry form
- [x] `faq.html` — frequently asked questions

## 3. Confirmed services, guide prices and working times

| Service | Existing guide price | Working time |
|---|---:|---|
| Exterior Valet | £25 | 1–1.5 hours |
| Interior Valet | £25 | 1–1.5 hours |
| Full Valet | £40 | 2–3 hours |
| Interior Detail (Deep Interior Clean) | From £70 | 2–3 hours |
| Seat Extraction | £15 per seat | Depends on condition and number of seats |
| Floor Mat Extraction | £10 each | Depends on condition and number of mats |
| Engine Bay Detail | £20 | 20–30 minutes |
| Clay Bar Decontamination | From £30 | 20–30 minutes |
| Machine Polishing / Paint Correction | From £130 existing guide price | To be confirmed |
| Ceramic Coating — 2 year | From £110 existing guide price | To be confirmed |

### Optional extras

- [x] Spray Sealant — £10
- [x] Headlight Restoration — from £40
- [x] Pet Hair Removal — from £15
- [x] Excessive Mud / Sand Surcharge — from £10

### Offers

- [x] First-time Full Valet — £35 instead of £40
- [x] Refer a friend — £5 off each friend

## 4. Package options

### Paint correction

- [x] 1-step paint correction
- [x] 2-step paint correction
- [x] Small vehicle option
- [x] Medium vehicle option
- [x] Large vehicle option
- [x] “Not sure — please advise” option for customers who cannot classify their vehicle

### Ceramic coating

- [x] 2-year coating
- [x] 3-year coating
- [x] 4-year coating
- [x] Small vehicle option
- [x] Medium vehicle option
- [x] Large vehicle option
- [x] “Not sure — please advise” option for customers who cannot classify their vehicle

- [x] Pricing page package selector added
- [x] Package selector passes choices to booking form
- [x] Booking form conditionally shows relevant step / duration / size fields
- [x] Selected package details are included in the prepared SMS
- [x] Existing 50% deposit notice is shown for paint correction and ceramic coating

## 5. Client information still awaited

- [ ] Final price ranges for every service
- [ ] Price ranges for 1-step paint correction by vehicle size
- [ ] Price ranges for 2-step paint correction by vehicle size
- [ ] Price ranges for 2-year ceramic coating by vehicle size
- [ ] Price ranges for 3-year ceramic coating by vehicle size
- [ ] Price ranges for 4-year ceramic coating by vehicle size
- [ ] Confirmed time ranges for paint correction
- [ ] Confirmed time ranges for ceramic coating
- [ ] Time estimates for optional extras, if the client wants them displayed
- [ ] Definitions or examples of Small / Medium / Large vehicle categories
- [ ] Confirm whether existing general guide prices remain unchanged once new package ranges are supplied

**Do not invent missing values.** Keep them marked “To be confirmed” or state that JF will confirm after reviewing the vehicle.

## 6. Brand and assets

- [x] Approved car-and-JF logo in header and footer: `assets/images/jf-mark-transparent.webp`
- [x] High-quality PNG logo copy: `assets/images/jf-mark-transparent.png`
- [x] Orange JF favicon set retained
- [x] Black, orange and silver palette in `assets/css/style.css`
- [x] Older unused logo and car-only favicon attempts removed from the working project
- [x] Real customer photos retained in WebP format

## 7. Technical implementation

- [x] Ten responsive HTML pages
- [x] Shared stylesheet: `assets/css/style.css`
- [x] Shared JavaScript: `assets/js/script.js`
- [x] Shared business configuration: `assets/js/site-config.js`
- [x] Mobile navigation
- [x] Before-and-after sliders
- [x] FAQ accordions
- [x] SMS booking enquiry form
- [x] Conditional package fields and pricing-page prefill
- [x] Reduced-motion support and visible keyboard focus
- [x] Cache-busting versions updated after the maintenance change
- [x] Project handoff, editing guide, state file and inventory updated

## 8. Pre-launch tasks

- [ ] Confirm all final prices and timings with the client
- [ ] Confirm vehicle-size definitions
- [ ] Recheck the package selector and booking SMS on mobile and desktop
- [ ] Test all navigation and footer links
- [ ] Test phone and SMS links on iOS and Android
- [ ] Test every before-and-after slider
- [ ] Recheck logo and favicon at all breakpoints
- [ ] Confirm social profile URLs with the owner
- [ ] Complete Google Business Profile setup and verification
- [ ] Add genuine reviews when available
- [ ] Add appropriate legal/policy information
- [ ] Complete final cross-browser and device testing
- [ ] Connect final domain and hosting

---

## Delivery rule

Use delta ZIPs for routine website updates. Only create a full project archive when explicitly requested. Keep `PROJECT-HANDOFF.md` and `PROJECT-STATE.json` aligned with any material business or technical change.
