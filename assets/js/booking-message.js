/* Reliable booking hand-off: WhatsApp on desktop, SMS on iPhone/iPad. */
(() => {
  const form = document.querySelector('#booking-form');
  if (!form) return;

  const numberInternational = '447718823290';
  const numberDisplay = '07718 823290';
  const submitButton = form.querySelector('button[type="submit"]');
  const fallback = document.querySelector('#booking-message-fallback');
  const copyButton = document.querySelector('#copy-booking-message');
  const preview = document.querySelector('#booking-message-preview');
  let latestMessage = '';

  const isAppleMobile = () => {
    const ua = navigator.userAgent || '';
    return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  };

  function fieldValue(name) {
    const field = form.elements.namedItem(name);
    if (!field) return '';
    if (field instanceof RadioNodeList) return field.value || '';
    return field.value || '';
  }

  function buildMessage() {
    const lines = [
      'Hi JF, I would like to request a booking.',
      '',
      `Name: ${fieldValue('name')}`,
      `Phone: ${fieldValue('phone')}`,
      `Vehicle: ${fieldValue('vehicle')}`,
      `Service address: ${fieldValue('address')}`,
      `Service: ${form.querySelector('#booking-service')?.selectedOptions[0]?.textContent.trim() || ''}`
    ];

    const optional = [
      ['Correction type', 'paintStep'], ['Vehicle size', 'vehicleSize'],
      ['Coating protection', 'coatingTerm'], ['Coating vehicle size', 'vehicleSizeCoating'],
      ['Number of seats', 'seatQuantity'], ['Number of floor mats', 'matQuantity']
    ];
    optional.forEach(([label, name]) => {
      const value = fieldValue(name);
      if (value) lines.push(`${label}: ${value}`);
    });

    const extras = [...form.querySelectorAll('input[name="extras"]:checked')].map(el =>
      el.closest('label')?.innerText.replace(/\s+/g, ' ').trim() || el.value
    );
    if (extras.length) lines.push(`Extras: ${extras.join(', ')}`);
    if (form.querySelector('#first-time-full-valet')?.checked) lines.push('First-time Full Valet offer: Yes');

    lines.push(
      `Preferred date: ${fieldValue('date')}`,
      `Preferred time: ${fieldValue('time')}`
    );
    const notes = fieldValue('notes').trim();
    if (notes) lines.push(`Additional notes: ${notes}`);

    const price = form.querySelector('[data-estimate-price]')?.textContent.trim();
    const duration = form.querySelector('[data-estimate-time]')?.textContent.trim();
    if (price && !/choose|—/i.test(price)) lines.push(`Website estimate: ${price}`);
    if (duration && !/choose|—/i.test(duration)) lines.push(`Estimated time: ${duration}`);
    lines.push('', 'Please let me know if this date and time are suitable. Thank you.');
    return lines.join('\n');
  }

  function setMode() {
    const sms = isAppleMobile();
    if (submitButton) submitButton.textContent = sms ? 'Send Text Message' : 'Send WhatsApp Message';
    document.querySelectorAll('[data-sms-link]').forEach(link => {
      link.textContent = sms ? 'Text JF' : 'WhatsApp JF';
      link.href = sms ? `sms:+${numberInternational}` : `https://wa.me/${numberInternational}`;
      if (!sms) link.target = '_blank';
      else link.removeAttribute('target');
      link.rel = 'noopener';
    });
    if (fallback) {
      const method = sms ? 'Messages' : 'WhatsApp';
      fallback.querySelectorAll('[data-message-app]').forEach(el => el.textContent = method);
    }
  }

  setMode();
  window.addEventListener('pageshow', setMode);
  window.addEventListener('resize', setMode, { passive: true });

  // Capture before the older booking.js handler so this hand-off is consistent.
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!form.reportValidity()) return;
    latestMessage = buildMessage();
    if (preview) preview.value = latestMessage;
    if (fallback) fallback.hidden = false;

    if (isAppleMobile()) {
      window.location.href = `sms:+${numberInternational}&body=${encodeURIComponent(latestMessage)}`;
    } else {
      const url = `https://wa.me/${numberInternational}?text=${encodeURIComponent(latestMessage)}`;
      window.location.href = url;
    }
  }, true);

  copyButton?.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    if (!latestMessage) latestMessage = buildMessage();
    if (preview) {
      preview.hidden = false;
      preview.value = latestMessage;
      preview.focus();
      preview.select();
    }
    try {
      await navigator.clipboard.writeText(latestMessage);
      copyButton.textContent = 'Message copied';
    } catch (_) {
      copyButton.textContent = 'Select the message below to copy';
    }
  });
})();
