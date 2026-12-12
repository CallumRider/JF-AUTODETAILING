"use strict";

(() => {
  const form = document.querySelector("[data-smart-booking-form]");
  if (!form) return;

  const $ = (selector) => form.querySelector(selector);
  const service = $("#booking-service");
  const seatQuantity = $("#seat-quantity");
  const matQuantity = $("#mat-quantity");
  const paintStep = $("#paint-step");
  const coatingTerm = $("#coating-term");
  const paintVehicleSize = $("#vehicle-size");
  const coatingVehicleSize = $("#vehicle-size-coating");
  const getVehicleSize = () => service.value === "ceramic-coating" ? coatingVehicleSize : paintVehicleSize;
  const firstTimeOffer = $("#first-time-full-valet");
  const dateField = $("#booking-date");
  const depositAlert = $("[data-deposit-alert]");
  const estimatePrice = $("[data-estimate-price]");
  const estimatePriceNote = $("[data-estimate-price-note]");
  const estimateTime = $("[data-estimate-time]");
  const estimateTimeNote = $("[data-estimate-time-note]");
  const estimateBreakdown = $("[data-estimate-breakdown]");
  const estimateFootnote = $("[data-estimate-footnote]");

  const serviceDetails = {
    "exterior-valet": { label: "Exterior Valet", price: 25, duration: "1–1.5 hours" },
    "interior-valet": { label: "Interior Valet", price: 25, duration: "1–1.5 hours" },
    "full-valet": { label: "Full Valet", price: 40, duration: "2–3 hours" },
    "interior-detail": { label: "Interior Detail (Deep Interior Clean)", price: 70, from: true, duration: "2–3 hours" },
    "seat-extraction": { label: "Seat Extraction", unitPrice: 15, quantity: "seats", duration: "Depends on condition and number of seats" },
    "floor-mat-extraction": { label: "Floor Mat Extraction", unitPrice: 10, quantity: "floor mats", duration: "Depends on condition and number of mats" },
    "engine-bay": { label: "Engine Bay Detail", price: 20, duration: "20–30 minutes" },
    "clay-bar": { label: "Clay Bar Decontamination", price: 30, from: true, duration: "20–30 minutes" },
    "paint-correction": { label: "Machine Polishing / Paint Correction", price: 130, from: true, duration: "To be confirmed after vehicle assessment" },
    "ceramic-coating": { label: "Ceramic Coating", duration: "To be confirmed after vehicle assessment" }
  };

  const extraDetails = {
    "spray-sealant": { label: "Spray Sealant", price: 10 },
    "headlight-restoration": { label: "Headlight Restoration", price: 40, from: true },
    "pet-hair-removal": { label: "Pet Hair Removal", price: 15, from: true },
    "mud-sand": { label: "Excessive Mud / Sand Surcharge", price: 10, from: true }
  };

  const formatPrice = (amount) => `£${amount.toFixed(0)}`;
  const selectedExtras = () => [...form.querySelectorAll('input[name="extras"]:checked')];
  const selectedOption = (select) => select?.selectedOptions?.[0]?.textContent?.trim() || "";
  const show = (selector, visible) => {
    const element = $(selector);
    if (element) element.hidden = !visible;
  };

  const updateConditionalFields = () => {
    const selectedService = service.value;
    const isPaint = selectedService === "paint-correction";
    const isCoating = selectedService === "ceramic-coating";
    const isFullValet = selectedService === "full-valet";

    show('[data-service-option="seat-extraction"]', selectedService === "seat-extraction");
    show('[data-service-option="floor-mat-extraction"]', selectedService === "floor-mat-extraction");
    show('[data-service-option="paint-correction"]', isPaint);
    show('[data-service-option="ceramic-coating"]', isCoating);
    show('[data-service-option="full-valet"]', isFullValet);

    if (seatQuantity) seatQuantity.required = selectedService === "seat-extraction";
    if (matQuantity) matQuantity.required = selectedService === "floor-mat-extraction";
    if (paintStep) paintStep.required = isPaint;
    if (coatingTerm) coatingTerm.required = isCoating;
    if (paintVehicleSize) paintVehicleSize.required = isPaint;
    if (coatingVehicleSize) coatingVehicleSize.required = isCoating;

    if (!isPaint && paintStep) paintStep.value = "";
    if (!isCoating && coatingTerm) coatingTerm.value = "";
    if (!isPaint && paintVehicleSize) paintVehicleSize.value = "";
    if (!isCoating && coatingVehicleSize) coatingVehicleSize.value = "";
    if (!isFullValet && firstTimeOffer) firstTimeOffer.checked = false;

    if (depositAlert) {
      depositAlert.hidden = !(isPaint || isCoating);
      depositAlert.classList.toggle("show", isPaint || isCoating);
    }
  };

  const getEstimate = () => {
    const serviceKey = service.value;
    const base = serviceDetails[serviceKey];
    const extras = selectedExtras().map((checkbox) => extraDetails[checkbox.value]).filter(Boolean);
    const breakdown = [];
    let knownTotal = 0;
    let hasFromPrice = false;
    let hasUnknownPrice = false;
    let priceNote = "";
    let time = base?.duration || "Choose a service to see the estimated time.";
    let timeNote = "";

    if (!base) {
      return { price: "Choose a service", priceNote: "Select a service above to see an estimate based on the published prices.", time: "—", timeNote: "", breakdown: [], footnote: "Prices are guide estimates. JF will confirm the final quote before agreeing the booking." };
    }

    let basePrice;
    let baseFrom = Boolean(base.from);
    if (serviceKey === "seat-extraction") {
      const quantity = Math.max(1, Number(seatQuantity?.value) || 1);
      basePrice = base.unitPrice * quantity;
      breakdown.push({ label: `${base.label} × ${quantity}`, price: formatPrice(basePrice) });
    } else if (serviceKey === "floor-mat-extraction") {
      const quantity = Math.max(1, Number(matQuantity?.value) || 1);
      basePrice = base.unitPrice * quantity;
      breakdown.push({ label: `${base.label} × ${quantity}`, price: formatPrice(basePrice) });
    } else if (serviceKey === "full-valet" && firstTimeOffer?.checked) {
      basePrice = 35;
      baseFrom = false;
      breakdown.push({ label: "Full Valet (first-time offer)", price: formatPrice(basePrice) });
    } else if (serviceKey === "ceramic-coating") {
      if (coatingTerm?.value === "2-year") {
        basePrice = 110;
        baseFrom = true;
        breakdown.push({ label: `2-year Ceramic Coating · ${getVehicleSize()?.value || "vehicle size not selected"}`, price: "From £110" });
      } else if (coatingTerm?.value === "3-year" || coatingTerm?.value === "4-year") {
        hasUnknownPrice = true;
        breakdown.push({ label: `${selectedOption(coatingTerm)} Ceramic Coating · ${getVehicleSize()?.value || "vehicle size not selected"}`, price: "To be confirmed" });
        priceNote = "The 3-year and 4-year coating prices are not yet listed. JF will confirm the price for your vehicle.";
      } else {
        hasUnknownPrice = true;
        breakdown.push({ label: "Ceramic Coating", price: "Choose a protection length" });
        priceNote = "Choose a coating length and vehicle size to complete your estimate.";
      }
    } else if (serviceKey === "paint-correction") {
      basePrice = 130;
      baseFrom = true;
      const correction = selectedOption(paintStep) || "Paint correction";
      const size = paintVehicleSize?.value || "vehicle size not selected";
      breakdown.push({ label: `${correction} · ${size}`, price: "From £130" });
    } else {
      basePrice = base.price;
      if (typeof basePrice === "number") {
        breakdown.push({ label: base.label, price: `${baseFrom ? "From " : ""}${formatPrice(basePrice)}` });
      } else {
        hasUnknownPrice = true;
        breakdown.push({ label: base.label, price: "To be confirmed" });
      }
    }

    if (typeof basePrice === "number") knownTotal += basePrice;
    if (baseFrom) hasFromPrice = true;

    extras.forEach((extra) => {
      knownTotal += extra.price;
      if (extra.from) hasFromPrice = true;
      breakdown.push({ label: extra.label, price: `${extra.from ? "From " : ""}${formatPrice(extra.price)}` });
    });

    let price;
    if (hasUnknownPrice) {
      price = "Price to be confirmed";
      if (extras.length) {
        const extraTotal = extras.reduce((sum, extra) => sum + extra.price, 0);
        priceNote = `${priceNote ? `${priceNote} ` : ""}Priced extras add ${hasFromPrice ? "from " : ""}${formatPrice(extraTotal)}.`;
      }
    } else {
      price = `${hasFromPrice ? "From " : ""}${formatPrice(knownTotal)}`;
      priceNote = hasFromPrice
        ? "This is a starting estimate because one or more selected services are listed as ‘from’ prices. The final price depends on the vehicle and its condition."
        : "Based on the current prices shown on the Pricing page.";
    }

    if (extras.length) {
      timeNote = "Timing for selected extras is confirmed when booking.";
    } else if (serviceKey === "seat-extraction" || serviceKey === "floor-mat-extraction") {
      timeNote = "JF will confirm the time after checking the condition and quantity.";
    } else if (serviceKey === "paint-correction" || serviceKey === "ceramic-coating") {
      timeNote = "Completion time is confirmed after a vehicle assessment.";
    }

    return {
      price,
      priceNote,
      time,
      timeNote,
      breakdown,
      footnote: "This is an estimate, not a confirmed quote. ‘From’ prices may change with vehicle size and condition. Any eligible £5 refer-a-friend rewards are confirmed by JF and are not automatically deducted here. JF will confirm the final price and timing before the booking is agreed."
    };
  };

  const renderEstimate = () => {
    const estimate = getEstimate();
    if (estimatePrice) estimatePrice.textContent = estimate.price;
    if (estimatePriceNote) estimatePriceNote.textContent = estimate.priceNote;
    if (estimateTime) estimateTime.textContent = estimate.time;
    if (estimateTimeNote) estimateTimeNote.textContent = estimate.timeNote;
    if (estimateFootnote) estimateFootnote.textContent = estimate.footnote;
    if (estimateBreakdown) {
      estimateBreakdown.replaceChildren();
      estimate.breakdown.forEach((item) => {
        const row = document.createElement("li");
        const label = document.createElement("span");
        const price = document.createElement("span");
        label.textContent = item.label;
        price.textContent = item.price;
        row.append(label, price);
        estimateBreakdown.append(row);
      });
    }
  };

  const getBookingMessage = () => {
    const data = new FormData(form);
    const serviceKey = data.get("service");
    const base = serviceDetails[serviceKey];
    const extras = selectedExtras().map((checkbox) => extraDetails[checkbox.value]?.label).filter(Boolean);
    const estimate = getEstimate();
    const lines = [
      "Hi JF Auto Detailing, I'd like to arrange a booking.",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Vehicle: ${data.get("vehicle")}`,
      `Service: ${base?.label || serviceKey}`
    ];

    if (serviceKey === "seat-extraction") lines.push(`Number of seats: ${data.get("seatQuantity")}`);
    if (serviceKey === "floor-mat-extraction") lines.push(`Number of floor mats: ${data.get("matQuantity")}`);
    if (serviceKey === "paint-correction") {
      lines.push(`Correction type: ${selectedOption(paintStep)}`, `Vehicle size: ${selectedOption(getVehicleSize())}`);
    }
    if (serviceKey === "ceramic-coating") {
      lines.push(`Coating protection: ${selectedOption(coatingTerm)}`, `Vehicle size: ${selectedOption(getVehicleSize())}`);
    }
    if (serviceKey === "full-valet" && firstTimeOffer?.checked) lines.push("First-time Full Valet offer requested: £35");
    lines.push(`Extras: ${extras.length ? extras.join(", ") : "None"}`);
    lines.push(`Estimated price: ${estimate.price}`);
    if (estimate.priceNote) lines.push(`Estimate note: ${estimate.priceNote}`);
    lines.push(`Estimated time: ${estimate.time}`);
    if (estimate.timeNote) lines.push(`Timing note: ${estimate.timeNote}`);
    lines.push(`Preferred date: ${data.get("date")}`, `Preferred time: ${data.get("time")}`);
    if (data.get("notes")) lines.push(`Notes: ${data.get("notes")}`);
    return lines.join("\n");
  };

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  if (dateField) dateField.min = today.toISOString().slice(0, 10);

  [service, seatQuantity, matQuantity, paintStep, coatingTerm, paintVehicleSize, coatingVehicleSize, firstTimeOffer].filter(Boolean).forEach((field) => {
    field.addEventListener("change", () => {
      updateConditionalFields();
      renderEstimate();
    });
    field.addEventListener("input", renderEstimate);
  });
  form.querySelectorAll('input[name="extras"]').forEach((checkbox) => checkbox.addEventListener("change", renderEstimate));

  const params = new URLSearchParams(window.location.search);
  const packageType = params.get("package");
  if (packageType === "paint-correction") {
    service.value = "paint-correction";
    if (paintStep) paintStep.value = params.get("step") || "";
  } else if (packageType === "ceramic-coating") {
    service.value = "ceramic-coating";
    if (coatingTerm) coatingTerm.value = params.get("term") || "";
  }
  if (params.get("size") && getVehicleSize()) getVehicleSize().value = params.get("size");

  updateConditionalFields();
  renderEstimate();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const config = window.JF_SITE_CONFIG || {};
    const smsBase = config.smsUrl || "sms:+447718823290";
    const separator = smsBase.includes("?") ? "&" : "?";
    const message = getBookingMessage();
    window.location.href = `${smsBase}${separator}body=${encodeURIComponent(message)}`;
  });
})();
