"use strict";

const config = window.JF_SITE_CONFIG || {};
const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

qsa("[data-config-text]").forEach((element) => {
  const path = element.dataset.configText.split(".");
  let value = config;
  path.forEach((key) => { value = value?.[key]; });
  if (typeof value === "string" && value) element.textContent = value;
});

qsa("[data-phone-link]").forEach((link) => {
  link.href = `tel:${config.phoneHref}`;
});

qsa("[data-sms-link]").forEach((link) => {
  link.href = config.smsUrl;
});

qsa("[data-social]").forEach((link) => {
  const url = config.social?.[link.dataset.social];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

qsa("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuToggle = qs(".menu-toggle");
const navLinks = qs(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  qsa("a", navLinks).forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
}

const revealItems = qsa(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px 80px" });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

qsa("[data-compare]").forEach((range) => {
  const compare = range.closest(".compare");
  const update = () => compare?.style.setProperty("--position", `${range.value}%`);
  range.addEventListener("input", update);
  update();
});

qsa(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.nextElementSibling?.classList.toggle("open", !isOpen);
  });
});

const dateField = qs('input[type="date"]');
if (dateField) {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateField.min = today.toISOString().split("T")[0];
}

const serviceSelect = qs("#service");
const depositAlert = qs(".deposit-alert");
const paintStepWrap = qs("[data-paint-step-wrap]");
const paintStepSelect = qs("#paint-step");
const coatingTermWrap = qs("[data-coating-term-wrap]");
const coatingTermSelect = qs("#coating-term");
const vehicleSizeWrap = qs("[data-vehicle-size-wrap]");
const vehicleSizeSelect = qs("#vehicle-size");

const updateBookingOptions = () => {
  if (!serviceSelect) return;
  const isPaintCorrection = serviceSelect.value === "Paint Correction / Machine Polishing";
  const isCeramicCoating = serviceSelect.value === "Ceramic Coating";
  const needsVehicleSize = isPaintCorrection || isCeramicCoating;

  if (paintStepWrap && paintStepSelect) {
    paintStepWrap.hidden = !isPaintCorrection;
    paintStepSelect.required = isPaintCorrection;
    if (!isPaintCorrection) paintStepSelect.value = "";
  }
  if (coatingTermWrap && coatingTermSelect) {
    coatingTermWrap.hidden = !isCeramicCoating;
    coatingTermSelect.required = isCeramicCoating;
    if (!isCeramicCoating) coatingTermSelect.value = "";
  }
  if (vehicleSizeWrap && vehicleSizeSelect) {
    vehicleSizeWrap.hidden = !needsVehicleSize;
    vehicleSizeSelect.required = needsVehicleSize;
    if (!needsVehicleSize) vehicleSizeSelect.value = "";
  }
  if (depositAlert) {
    depositAlert.classList.toggle("show", isPaintCorrection || isCeramicCoating);
  }
};

if (serviceSelect) {
  serviceSelect.addEventListener("change", updateBookingOptions);
  updateBookingOptions();
}

const packagePicker = qs("[data-package-picker]");
if (packagePicker) {
  const packageType = qs("#package-type", packagePicker);
  const packageStepWrap = qs("[data-package-step-wrap]", packagePicker);
  const packageStep = qs("#package-step", packagePicker);
  const packageTermWrap = qs("[data-package-term-wrap]", packagePicker);
  const packageTerm = qs("#package-term", packagePicker);
  const packageSizeWrap = qs("[data-package-size-wrap]", packagePicker);
  const packageSize = qs("#package-size", packagePicker);
  const packageTitle = qs("[data-package-title]", packagePicker);
  const packageDescription = qs("[data-package-description]", packagePicker);
  const packagePrice = qs("[data-package-price]", packagePicker);
  const packageTime = qs("[data-package-time]", packagePicker);
  const packageContinue = qs("[data-package-continue]", packagePicker);

  const updatePackagePicker = () => {
    const type = packageType?.value || "";
    const isPaintCorrection = type === "paint-correction";
    const isCeramicCoating = type === "ceramic-coating";
    const hasService = Boolean(type);

    if (packageStepWrap && packageStep) {
      packageStepWrap.hidden = !isPaintCorrection;
      packageStep.required = isPaintCorrection;
      if (!isPaintCorrection) packageStep.value = "";
    }
    if (packageTermWrap && packageTerm) {
      packageTermWrap.hidden = !isCeramicCoating;
      packageTerm.required = isCeramicCoating;
      if (!isCeramicCoating) packageTerm.value = "";
    }
    if (packageSizeWrap && packageSize) {
      packageSizeWrap.hidden = !hasService;
      packageSize.required = hasService;
      if (!hasService) packageSize.value = "";
    }

    const isComplete = hasService && Boolean(packageSize?.value) &&
      (!isPaintCorrection || Boolean(packageStep?.value)) &&
      (!isCeramicCoating || Boolean(packageTerm?.value));

    if (packageTitle) {
      const sizeSummary = packageSize?.value === "Not sure — please advise"
        ? "vehicle size to be confirmed"
        : `${packageSize?.value || ""} vehicle`;
      if (!hasService) packageTitle.textContent = "Choose a service to build your package.";
      else if (isPaintCorrection && packageStep?.value && packageSize?.value) packageTitle.textContent = `${packageStep.value} paint correction · ${sizeSummary}`;
      else if (isCeramicCoating && packageTerm?.value && packageSize?.value) packageTitle.textContent = `${packageTerm.value} ceramic coating · ${sizeSummary}`;
      else packageTitle.textContent = isPaintCorrection ? "Choose a correction type and vehicle size." : "Choose a coating length and vehicle size.";
    }
    if (packageDescription) {
      packageDescription.textContent = isComplete
        ? "Your selection is ready to add to a booking enquiry. JF will confirm the exact package details with you."
        : "Select the service, then choose the relevant stage or coating length and your vehicle size.";
    }
    if (packagePrice) packagePrice.textContent = "To be confirmed";
    if (packageTime) packageTime.textContent = "To be confirmed";
    if (packageContinue) {
      packageContinue.disabled = !isComplete;
      packageContinue.textContent = isComplete ? "Enquire about this package" : "Choose all options to continue";
    }
  };

  [packageType, packageStep, packageTerm, packageSize].filter(Boolean).forEach((field) => {
    field.addEventListener("change", updatePackagePicker);
  });

  packageContinue?.addEventListener("click", () => {
    if (packageContinue.disabled) return;
    const params = new URLSearchParams();
    params.set("package", packageType.value);
    params.set("size", packageSize.value);
    if (packageType.value === "paint-correction") params.set("step", packageStep.value);
    if (packageType.value === "ceramic-coating") params.set("term", packageTerm.value);
    window.location.href = `booking.html?${params.toString()}#booking-form`;
  });

  updatePackagePicker();
}

const openSms = (message) => {
  const separator = config.smsUrl.includes("?") ? "&" : "?";
  window.location.href = `${config.smsUrl}${separator}body=${encodeURIComponent(message)}`;
};

const bookingForm = qs("[data-booking-form]");
if (bookingForm) {
  const bookingParams = new URLSearchParams(window.location.search);
  const selectedPackage = bookingParams.get("package");
  if (selectedPackage === "paint-correction" && serviceSelect) {
    serviceSelect.value = "Paint Correction / Machine Polishing";
    if (paintStepSelect) paintStepSelect.value = bookingParams.get("step") || "";
  } else if (selectedPackage === "ceramic-coating" && serviceSelect) {
    serviceSelect.value = "Ceramic Coating";
    if (coatingTermSelect) coatingTermSelect.value = bookingParams.get("term") || "";
  }
  if (vehicleSizeSelect && bookingParams.get("size")) vehicleSizeSelect.value = bookingParams.get("size");
  updateBookingOptions();

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);
    const extras = data.getAll("extras");
    const message = [
      "Hi JF Auto Detailing, I'd like to arrange a booking.",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Vehicle: ${data.get("vehicle")}`,
      `Service: ${data.get("service")}`,
      data.get("paintStep") ? `Paint correction: ${data.get("paintStep")}` : "",
      data.get("coatingTerm") ? `Coating protection: ${data.get("coatingTerm")}` : "",
      data.get("vehicleSize") ? `Vehicle size: ${data.get("vehicleSize")}` : "",
      extras.length ? `Extras: ${extras.join(", ")}` : "Extras: None",
      `Preferred date: ${data.get("date")}`,
      `Preferred time: ${data.get("time")}`,
      data.get("notes") ? `Notes: ${data.get("notes")}` : ""
    ].filter(Boolean).join("\n");

    openSms(message);
  });
}

const contactForm = qs("[data-contact-form]");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const message = [
      "Hi JF Auto Detailing, I have an enquiry.",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Message: ${data.get("message")}`
    ].join("\n");

    openSms(message);
  });
}
