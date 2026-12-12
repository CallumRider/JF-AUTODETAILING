# Final mobile menu and booking message fixes — 9 December 2026

This incremental update is based on the previously supplied `jf-autodetailing-final-mobile-pricing-update.zip`.

## Changes
- Corrected the mobile/iOS header layout so the burger menu sits neatly at the far right, with the logo kept to the left.
- The booking form button reads **Send WhatsApp Message** on desktop and opens a pre-filled WhatsApp chat with JF.
- On iPhone/iPad, the button reads **Send Text Message** and opens Messages with the booking details pre-filled.
- Added visible fallback instructions beneath the booking button, including a copy-message option and JF's phone number.
- The floating booking-page contact link also switches between WhatsApp and SMS based on the device.
- Updated the stylesheet cache version on all pages.

## Important
The WhatsApp/SMS hand-off depends on the visitor having WhatsApp or Messages available and their browser/device allowing the link to open. The fallback lets the visitor copy the prepared booking text and send it manually. A booking is not confirmed until JF replies and agrees the date and time.
