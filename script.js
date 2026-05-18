/* ===== SERVICES DATABASE ===== */
/* Contains all service data including problems, pricing, and professional details */
const services = [
  {
    /* Plumber Service */
    title: "Plumber",
    worker: "Ramesh",
    description: "Leak repairs, pipe fitting, bathroom maintenance, and quick plumbing support.",
    image: serviceImages.plumber,
    price: "Rs. 500",
    distance: "3 km away",
    rating: "5.0",
    minorProblems: ["Tap leakage", "Low water pressure", "Blocked sink", "Shower fitting issue"],
    majorProblems: ["Burst pipe repair", "Bathroom pipeline replacement", "Overhead tank connection issue", "Underground leakage inspection"],
    detailsNote: "Best for bathroom fittings, kitchen leakage, and urgent pipe repair jobs.",
    problemOptions: [
      { name: "Tap Leakage", level: "Minor", rate: "Rs. 300", description: "Quick inspection and leak fixing for kitchen or bathroom taps." },
      { name: "Blocked Sink", level: "Minor", rate: "Rs. 350", description: "Drain cleaning and blockage removal for regular water flow." },
      { name: "Pipe Burst Repair", level: "Major", rate: "Rs. 900", description: "Emergency repair for broken or leaking water pipelines." },
      { name: "Bathroom Pipeline Work", level: "Major", rate: "Rs. 1200", description: "Fixing or replacing bathroom line connections and fittings." }
    ]
  },
  {
    title: "Electrician",
    worker: "Amit",
    description: "Safe wiring, switchboard repair, lighting fixes, and appliance connections.",
    image: serviceImages.electrician,
    price: "Rs. 700",
    distance: "8 km away",
    rating: "5.0",
    minorProblems: ["Short circuit check", "Fan repair", "Switch replacement", "Light holder issue"],
    majorProblems: ["Full house wiring", "MCB panel fault", "Inverter connection issue", "Heavy load power tripping"],
    detailsNote: "Ideal for both minor electrical faults and major power safety issues.",
    problemOptions: [
      { name: "Short Circuit Check", level: "Minor", rate: "Rs. 400", description: "Fault detection for short circuit, sparks, or burning smell issues." },
      { name: "Switch or Socket Repair", level: "Minor", rate: "Rs. 250", description: "Repair or replacement of switches, sockets, and holders." },
      { name: "MCB Panel Problem", level: "Major", rate: "Rs. 950", description: "Inspection and repair for tripping or damaged MCB distribution boards." },
      { name: "House Wiring Work", level: "Major", rate: "Rs. 1800", description: "Large electrical rewiring for rooms, kitchens, or full home layouts." }
    ]
  },
  {
    title: "Carpenter",
    worker: "Suresh",
    description: "Furniture setup, shelving work, door repair, and modular wood fittings.",
    image: serviceImages.carpenter,
    price: "Rs. 610",
    distance: "11 km away",
    rating: "4.2",
    minorProblems: ["Loose hinges", "Drawer alignment", "Chair repair", "Shelf fixing"],
    majorProblems: ["Wardrobe installation", "Modular furniture fitting", "Door frame repair", "Custom wooden storage work"],
    detailsNote: "Suitable for small wood fixes as well as complete furniture installation.",
    problemOptions: [
      { name: "Loose Hinge Fix", level: "Minor", rate: "Rs. 280", description: "Tightening or replacing loose hinges on doors and cabinets." },
      { name: "Drawer Alignment", level: "Minor", rate: "Rs. 320", description: "Smooth drawer alignment and fitting adjustment service." },
      { name: "Wardrobe Installation", level: "Major", rate: "Rs. 1400", description: "Complete setup and fitting for wardrobes and storage units." },
      { name: "Door Frame Repair", level: "Major", rate: "Rs. 1100", description: "Repair and reinforcement of damaged wooden frames and fittings." }
    ]
  },
  {
    title: "AC Service",
    worker: "Vikram",
    description: "Cooling checkups, deep cleaning, gas refill, and emergency AC support.",
    image: serviceImages.acService,
    price: "Rs. 900",
    distance: "17 km away",
    rating: "4.9",
    minorProblems: ["AC not cooling properly", "Water dripping", "Filter cleaning", "Remote sensor issue"],
    majorProblems: ["Gas leakage refill", "Compressor problem", "PCB board repair", "Split AC installation"],
    detailsNote: "Recommended for regular maintenance, emergency cooling issues, and full AC setup.",
    problemOptions: [
      { name: "AC Not Cooling", level: "Minor", rate: "Rs. 450", description: "Basic cooling diagnosis, cleaning, and airflow check." },
      { name: "Water Dripping", level: "Minor", rate: "Rs. 400", description: "Drain pipe cleaning and leakage inspection for indoor units." },
      { name: "Gas Refill Service", level: "Major", rate: "Rs. 1600", description: "Gas leakage check with refill and cooling pressure balancing." },
      { name: "Compressor or PCB Issue", level: "Major", rate: "Rs. 2200", description: "Advanced repair for heavy AC component faults." }
    ]
  },
  {
    title: "Appliance Repair",
    worker: "Imran",
    description: "Expert repairs for refrigerators, washing machines, and kitchen appliances.",
    image: serviceImages.applianceRepair,
    price: "Rs. 950",
    distance: "21 km away",
    rating: "4.8",
    minorProblems: ["Microwave heating issue", "Washing machine vibration", "Refrigerator door seal issue", "Mixer not starting"],
    majorProblems: ["Compressor repair", "Motor replacement", "Drum repair", "Motherboard fault inspection"],
    detailsNote: "Covers common household appliances for both minor service and major repair cases.",
    problemOptions: [
      { name: "Washing Machine Vibration", level: "Minor", rate: "Rs. 380", description: "Inspection and balancing for excessive machine shaking." },
      { name: "Microwave Heating Issue", level: "Minor", rate: "Rs. 420", description: "Basic repair for low heating or startup issues." },
      { name: "Refrigerator Compressor Repair", level: "Major", rate: "Rs. 1900", description: "Repair for compressor-related cooling failures." },
      { name: "Motor or Drum Replacement", level: "Major", rate: "Rs. 2100", description: "Heavy repair work for washing machine motors and drum assemblies." }
    ]
  },
  {
    title: "Home Cleaning",
    worker: "Raj",
    description: "Deep home cleaning with kitchen, bathroom, and living room sanitization.",
    image: serviceImages.homeCleaning,
    price: "Rs. 550",
    distance: "12 km away",
    rating: "4.4",
    minorProblems: ["Bathroom stain cleaning", "Kitchen slab cleaning", "Dust removal", "Glass cleaning"],
    majorProblems: ["Full home deep cleaning", "Move-in cleaning", "Post-renovation cleanup", "Sofa and carpet intensive treatment"],
    detailsNote: "Helpful for daily cleaning needs and complete deep-cleaning packages.",
    problemOptions: [
      { name: "Kitchen Cleaning", level: "Minor", rate: "Rs. 350", description: "Countertop, slab, and surface cleaning for daily maintenance." },
      { name: "Bathroom Stain Removal", level: "Minor", rate: "Rs. 400", description: "Targeted cleaning for bathroom tiles, stains, and fittings." },
      { name: "Full Home Deep Cleaning", level: "Major", rate: "Rs. 1800", description: "Complete deep cleaning for multiple rooms and surfaces." },
      { name: "Post-Renovation Cleanup", level: "Major", rate: "Rs. 2400", description: "Dust, paint residue, and debris cleanup after civil work." }
    ]
  }
];

/* Available time slots for service bookings */
const timeSlots = [
  "09:00 AM - 11:00 AM",
  "11:30 AM - 01:30 PM",
  "02:00 PM - 04:00 PM",
  "04:30 PM - 06:30 PM"
];

/* localStorage key for persisting bookings */
const BOOKINGS_STORAGE_KEY = "trackedBookings";

/* ===== STATE MANAGEMENT ===== */
/* Global variables to track current user selections */
let selectedService = null;
let selectedBooking = null;
let selectedProblem = null;
let currentRating = 0;
const trackedBookings = loadTrackedBookings();

/* ===== DOM INITIALIZATION ===== */
/* Runs all initialization functions when DOM is ready */
document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  initializeHomePage();
  initializeServicePage();
  initializeLoginPage();
  initializeFeedbackPage();
});

/* ===== NAVIGATION FUNCTIONS ===== */
/* Handles mobile navigation toggle */
function initializeNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!navToggle || !navLinks) {
    return;
  }

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

function initializeHomePage() {
  if (document.body.dataset.page !== "home") {
    return;
  }

  /* Initialize all home page components */
  renderServices();
  renderTrackingCards();
  bindTrackingEvents();
  populateTimeSlots();
  setMinimumBookingDate();
  bindModalEvents();
  bindBookingForm();
  bindPaymentForm();
}

function initializeServicePage() {
  if (document.body.dataset.page !== "service") {
    return;
  }

  /* Get service data from URL query parameters */
  const service = getServiceFromQuery();

  /* Setup time slots and form validation */
  populateTimeSlots();
  setMinimumBookingDate();
  bindModalEvents();
  bindBookingForm();
  bindPaymentForm();

  if (!service) {
    renderMissingServiceState();
    return;
  }

  renderServicePage(service);
}

function renderServices() {
  const servicesGrid = document.getElementById("servicesGrid");

  if (!servicesGrid) {
    return;
  }

  /* Build service cards HTML using template literals for better performance */
  servicesGrid.innerHTML = services
    .map(
      (service) => `
        <article class="service-card clickable-card" data-service="${service.title}">
          <img class="service-image" src="${service.image}" alt="${service.title}">
          <div class="service-content">
            <h3>${service.worker}</h3>
            <p>${service.description}</p>
            <div class="worker-meta">
              <span>Service: ${service.title}</span>
              <span>Cost: ${service.price}</span>
              <span>Location: ${service.distance}</span>
              <span>Rating: ${service.rating} / 5</span>
            </div>
            <div class="service-meta">
              <span class="service-tag">${service.title}</span>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  /* Add click event listeners to cards for navigation */
  document.querySelectorAll(".clickable-card").forEach((card) => {
    card.addEventListener("click", () => navigateToServicePage(card.dataset.service));
  });
}

function renderTrackingCards() {
  const trackingGrid = document.getElementById("trackingGrid");

  if (!trackingGrid) {
    return;
  }

  const allBookings = [...trackedBookings];

  if (!allBookings.length) {
    trackingGrid.innerHTML = `
      <div class="tracking-empty">
        <p>No active service requests yet.<br>Book a service and it will appear here in pending state.</p>
      </div>
    `;
    return;
  }

  /* Build tracking cards with status badges and cancel button for pending bookings */
  trackingGrid.innerHTML = allBookings
    .map((booking) => {
      const statusClass = getStatusClass(booking.status);
      const canCancel = booking.status === "Pending";
      const infoText = "Assigned professional will reach out before the selected time slot for confirmation.";

      return `
        <article class="tracking-card">
          <div class="tracking-header">
            <div class="tracking-meta">
              <h3>${booking.serviceName}</h3>
              <p>Scheduled on ${formatDate(booking.date)}</p>
            </div>
            <span class="status-badge ${statusClass}">${booking.status}</span>
          </div>
          <p>Service: ${booking.serviceName}<br>Date: ${formatDate(booking.date)}<br>Slot: ${booking.timeSlot || "Not selected"}<br>Booking ID: ${booking.bookingId}</p>
          ${canCancel ? `<button class="cancel-booking-btn" data-booking-id="${booking.bookingId}">Cancel</button>` : ""}
        </article>
      `;
    })
    .join("");
}

function bindTrackingEvents() {
  const trackingGrid = document.getElementById("trackingGrid");

  if (!trackingGrid) {
    return;
  }

  trackingGrid.addEventListener("click", (event) => {
    const button = event.target;

    if (!button.classList.contains("cancel-booking-btn")) {
      return;
    }

    cancelBooking(button.dataset.bookingId);
  });
}

/* Cancel a pending booking and refresh the tracking list */
function cancelBooking(bookingId) {
  const bookingIndex = trackedBookings.findIndex((booking) => booking.bookingId === bookingId);

  if (bookingIndex === -1) {
    return;
  }

  /* Remove the booking from the array and update storage */
  trackedBookings.splice(bookingIndex, 1);
  saveTrackedBookings();
  renderTrackingCards();
}

/* Populates time slot options in select dropdown */
function populateTimeSlots() {
  const timeSlotSelect = document.getElementById("timeSlot");

  if (!timeSlotSelect) {
    return;
  }

  timeSlotSelect.innerHTML = `
    <option value="">Choose a slot</option>
    ${timeSlots.map((slot) => `<option value="${slot}">${slot}</option>`).join("")}
  `;
}

/* Sets minimum booking date to today */
function setMinimumBookingDate() {
  const bookingDateInput = document.getElementById("bookingDate");

  if (!bookingDateInput) {
    return;
  }

  const today = new Date();
  bookingDateInput.min = today.toISOString().split("T")[0];
}

/* ===== MODAL FUNCTIONS ===== */
/* Manages modal open/close states with keyboard handling */
function bindModalEvents() {
  /* Close modal when close button is clicked */
  document.querySelectorAll("[data-close]").forEach((element) => {
    element.addEventListener("click", () => closeModal(element.dataset.close));
  });

  /* Close modals when ESC key is pressed */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal("serviceDetailsModal");
      closeModal("bookingModal");
      closeModal("paymentModal");
    }
  });

  /* Hook for booking from details view */
  const detailsBookNowBtn = document.getElementById("detailsBookNowBtn");
  if (detailsBookNowBtn) {
    detailsBookNowBtn.addEventListener("click", () => {
      if (!selectedService) {
        return;
      }

      openBookingModal(selectedService.title);
    });
  }

  /* Hook for booking from selection view */
  const selectionStartBookingBtn = document.getElementById("selectionStartBookingBtn");
  if (selectionStartBookingBtn) {
    selectionStartBookingBtn.addEventListener("click", () => {
      if (!selectedService) {
        return;
      }

      openBookingModal(selectedService.title);
    });
  }
}

/* ===== ROUTING FUNCTIONS ===== */
/* Navigate to service detail page */
function navigateToServicePage(serviceName) {
  window.location.href = getServicePageUrl(serviceName);
}

/* Build service page URL with query parameter */
function getServicePageUrl(serviceName) {
  return `service.html?service=${encodeURIComponent(serviceName)}`;
}

/* Retrieve service data from URL query string */
function getServiceFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const serviceName = params.get("service");

  if (!serviceName) {
    return null;
  }

  return services.find((item) => item.title === serviceName) || null;
}

/* ===== SERVICE PAGE RENDERING ===== */
/* Populates service detail page with selected service information */
function renderServicePage(service) {
  /* Cache DOM elements for optimization - avoid repeated querySelector calls */
  const pageTitle = document.getElementById("servicePageTitle");
  const pageDescription = document.getElementById("servicePageDescription");
  const note = document.getElementById("serviceDetailsNote");
  const price = document.getElementById("selectedProblemPrice");
  const workerName = document.getElementById("serviceWorkerName");
  const heroImage = document.getElementById("serviceHeroImage");
  const heroTag = document.getElementById("serviceHeroTag");
  const basePrice = document.getElementById("serviceBasePrice");
  const serviceDistance = document.getElementById("serviceDistance");
  const serviceRating = document.getElementById("serviceRating");
  const customProblemInput = document.getElementById("customProblemInput");
  const customProblemError = document.getElementById("customProblemError");
  const breadcrumb = document.getElementById("serviceBreadcrumbLabel");
  const selectionProblemName = document.getElementById("selectionProblemName");
  const selectionProblemLevel = document.getElementById("selectionProblemLevel");
  const selectionProblemRate = document.getElementById("selectionProblemRate");
  const selectionProblemDescription = document.getElementById("selectionProblemDescription");

  selectedService = service;
  selectedProblem = null;

  /* Update all page elements with service data */
  if (pageTitle) {
    pageTitle.textContent = `${service.title} Service Details`;
  }

  if (pageDescription) {
    pageDescription.textContent = service.description;
  }

  if (note) {
    note.textContent = service.detailsNote;
  }

  if (price) {
    price.textContent = "Select a problem to view pricing";
  }

  if (workerName) {
    workerName.textContent = service.worker;
  }

  if (heroImage) {
    heroImage.src = service.image;
    heroImage.alt = service.title;
  }

  if (heroTag) {
    heroTag.textContent = service.title;
  }

  if (basePrice) {
    basePrice.textContent = service.price;
  }

  if (serviceDistance) {
    serviceDistance.textContent = service.distance;
  }

  if (serviceRating) {
    serviceRating.textContent = `${service.rating} / 5`;
  }

  if (customProblemInput) {
    customProblemInput.value = "";
  }

  if (customProblemError) {
    customProblemError.textContent = "";
  }

  if (breadcrumb) {
    breadcrumb.textContent = service.title;
  }

  if (selectionProblemName) {
    selectionProblemName.textContent = "Not selected";
  }

  if (selectionProblemLevel) {
    selectionProblemLevel.textContent = "-";
  }

  if (selectionProblemRate) {
    selectionProblemRate.textContent = "-";
  }

  if (selectionProblemDescription) {
    selectionProblemDescription.textContent = "Choose one of the options to see a short explanation here.";
  }

  /* Render problem lists */
  document.getElementById("minorProblemsList").innerHTML = service.minorProblems
    .map((problem) => `<li>${problem}</li>`)
    .join("");
  document.getElementById("majorProblemsList").innerHTML = service.majorProblems
    .map((problem) => `<li>${problem}</li>`)
    .join("");
  renderProblemOptions(service);
}

/* Handle missing or invalid service */
function renderMissingServiceState() {
  const pageTitle = document.getElementById("servicePageTitle");
  const pageDescription = document.getElementById("servicePageDescription");
  const detailsBookNowBtn = document.getElementById("detailsBookNowBtn");

  if (pageTitle) {
    pageTitle.textContent = "Service not found";
  }

  if (pageDescription) {
    pageDescription.textContent = "The selected service could not be loaded. Please return to the services list and try again.";
  }

  if (detailsBookNowBtn) {
    detailsBookNowBtn.disabled = true;
  }
}

/* ===== PROBLEM SELECTION ===== */
/* Renders problem options grouped by severity level (Minor/Major) */
function renderProblemOptions(service) {
  const problemOptionsList = document.getElementById("problemOptionsList");

  if (!problemOptionsList) {
    return;
  }

  /* Group problems by severity level for better UX */
  const groupedOptions = {
    Minor: [],
    Major: []
  };

  service.problemOptions.forEach((option, index) => {
    if (groupedOptions[option.level]) {
      groupedOptions[option.level].push({ ...option, index });
    }
  });

  /* Render grouped problem cards */
  problemOptionsList.innerHTML = Object.entries(groupedOptions)
    .filter(([, options]) => options.length > 0)
    .map(
      ([level, options]) => `
        <section class="problem-group">
          <div class="problem-group-header">
            <h5>${level} Service Options</h5>
            <span>${options.length} choices</span>
          </div>
          <div class="problem-group-grid">
            ${options
              .map(
                (option) => `
                  <div class="problem-option-card" data-problem-index="${option.index}">
                    <button class="problem-option-btn" type="button" data-problem-index="${option.index}">
                      <div class="problem-option-top">
                        <strong>${option.name}</strong>
                        <span class="problem-rate">${option.rate}</span>
                      </div>
                      <div class="problem-option-meta">
                        <span class="problem-level">${option.level}</span>
                      </div>
                      <p>${option.description}</p>
                    </button>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      `
    )
    .join("");

  /* Add event listeners to problem option buttons */
  document.querySelectorAll(".problem-option-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const option = service.problemOptions[Number(button.dataset.problemIndex)];
      selectProblemOption(option);
    });
  });
}

/* Handle problem selection and update UI */
function selectProblemOption(option) {
  const selectedIndex = selectedService?.problemOptions.findIndex((item) => item.name === option.name) ?? -1;

  /* Store selected problem in state */
  selectedProblem = {
    name: option.name,
    level: option.level,
    rate: option.rate,
    description: option.description,
    isCustom: false
  };

  /* Update selection panel with problem details */
  document.getElementById("customProblemInput").value = "";
  document.getElementById("customProblemError").textContent = "";
  document.getElementById("selectedProblemPrice").textContent = `${option.name} selected - ${option.rate}`;
  document.getElementById("selectionProblemName").textContent = option.name;
  document.getElementById("selectionProblemLevel").textContent = option.level;
  document.getElementById("selectionProblemRate").textContent = option.rate;
  document.getElementById("selectionProblemDescription").textContent = option.description;

  /* Highlight selected card */
  document.querySelectorAll(".problem-option-card").forEach((card) => {
    card.classList.toggle("selected", Number(card.dataset.problemIndex) === selectedIndex);
  });
}

/* ===== BOOKING FUNCTIONS ===== */
/* Open booking modal and prepare form */
function openBookingModal(serviceName) {
  selectedService = services.find((service) => service.title === serviceName) || null;
  selectedBooking = null;
  resetBookingErrors();

  const bookingForm = document.getElementById("bookingForm");
  const title = document.getElementById("bookingServiceTitle");

  if (bookingForm) {
    bookingForm.reset();
  }

  if (title) {
    title.textContent = `Book ${serviceName}`;
  }

  setMinimumBookingDate();
  openModal("bookingModal");
}

/* ===== FORM BINDING & SUBMISSION ===== */
/* Bind booking form submission */
function bindBookingForm() {
  const bookingForm = document.getElementById("bookingForm");

  if (!bookingForm) {
    return;
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    /* Get form values */
    const bookingDate = document.getElementById("bookingDate").value.trim();
    const timeSlot = document.getElementById("timeSlot").value.trim();
    let isValid = true;

    resetBookingErrors();

    /* Validate required fields */
    if (!bookingDate) {
      showError("bookingDateError", "Please select a booking date.");
      isValid = false;
    }

    if (!timeSlot) {
      showError("timeSlotError", "Please choose a time slot.");
      isValid = false;
    }

    if (!isValid || !selectedService) {
      return;
    }

    /* Create booking object and proceed to payment */
    selectedBooking = {
      serviceName: selectedService.title,
      date: bookingDate,
      status: "Pending",
      timeSlot
    };

    closeModal("bookingModal");
    initializePaymentFields();
    openModal("paymentModal");
  });
}

/* Bind payment form submission and method selection */
function bindPaymentForm() {
  const paymentForm = document.getElementById("paymentForm");

  if (!paymentForm) {
    return;
  }

  /* Update payment fields when method changes */
  document.querySelectorAll('input[name="paymentMethod"]').forEach((option) => {
    option.addEventListener("change", initializePaymentFields);
  });

  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
    const paymentError = document.getElementById("paymentError");
    const successMessage = document.getElementById("paymentSuccessMessage");

    paymentError.textContent = "";
    successMessage.classList.add("hidden");

    /* Validate payment fields based on selected method */
    if (!validatePaymentFields(paymentMethod)) {
      paymentError.textContent = "Please complete the payment details correctly.";
      return;
    }

    if (!selectedBooking) {
      paymentError.textContent = "Booking data is missing. Please start again.";
      return;
    }

    /* Attach simple dummy booking ID and keep status pending */
    selectedBooking.bookingId = document.getElementById("paymentId")?.value.trim() || `BOOK-${Date.now()}`;
    selectedBooking.status = "Pending";

    /* Save booking and show success */
    trackedBookings.unshift(selectedBooking);
    saveTrackedBookings();
    renderTrackingCards();
    successMessage.textContent = `Payment successful. Booking ID ${selectedBooking.bookingId} created and added to Pending.`;
    successMessage.classList.remove("hidden");

    /* Redirect immediately to home tracking after payment */
    paymentForm.reset();
    initializePaymentFields();
    closeModal("paymentModal");
    successMessage.classList.add("hidden");
    window.location.href = "index.html#tracking";
  });

  initializePaymentFields();
}

/* ===== PAYMENT FIELD MANAGEMENT ===== */
/* Initialize dynamic payment fields based on selected method */
function initializePaymentFields() {
  const paymentFields = document.getElementById("paymentFields");
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "upi";

  if (!paymentFields) {
    return;
  }

  /* Templates for different payment methods */
  const templates = {
    upi: `
      <div class="form-group">
        <label for="paymentId">Payment ID</label>
        <input type="text" id="paymentId" placeholder="BOOK1234">
      </div>
      <div class="form-group">
        <label for="upiId">UPI ID</label>
        <input type="text" id="upiId" placeholder="example@upi">
      </div>
    `,
    card: `
      <div class="form-group">
        <label for="paymentId">Payment ID</label>
        <input type="text" id="paymentId" placeholder="BOOK1234">
      </div>
      <div class="form-group">
        <label for="cardNumber">Card Number</label>
        <input type="text" id="cardNumber" placeholder="1234567890123456" maxlength="16">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="cardExpiry">Expiry</label>
          <input type="text" id="cardExpiry" placeholder="MM/YY" maxlength="5">
        </div>
        <div class="form-group">
          <label for="cardCvv">CVV</label>
          <input type="password" id="cardCvv" placeholder="123" maxlength="3">
        </div>
      </div>
    `,
    cash: `
      <div class="form-group">
        <label for="paymentId">Payment ID</label>
        <input type="text" id="paymentId" placeholder="BOOK1234">
      </div>
      <div class="form-group">
        <label for="cashNote">Cash payment note</label>
        <input type="text" id="cashNote" placeholder="Pay when the service professional arrives">
      </div>
    `
  };

  paymentFields.innerHTML = templates[paymentMethod];
}

/* ===== PAYMENT VALIDATION ===== */
/* Validate payment fields based on payment method */
function validatePaymentFields(paymentMethod) {
  const paymentId = document.getElementById("paymentId")?.value.trim() || "";
  if (paymentId.length < 4) {
    return false;
  }

  if (paymentMethod === "upi") {
    /* Allow any UPI ID entry; wrong or missing format still proceeds for pending booking. */
    return true;
  }

  if (paymentMethod === "card") {
    const cardNumber = document.getElementById("cardNumber")?.value.trim() || "";
    const cardExpiry = document.getElementById("cardExpiry")?.value.trim() || "";
    const cardCvv = document.getElementById("cardCvv")?.value.trim() || "";
    return /^\d{16}$/.test(cardNumber) && /^\d{2}\/\d{2}$/.test(cardExpiry) && /^\d{3}$/.test(cardCvv);
  }

  const cashNote = document.getElementById("cashNote")?.value.trim() || "";
  return cashNote.length >= 3;
}

/* ===== LOGIN PAGE ===== */
/* Manages login form submission and validation */
function initializeLoginPage() {
  if (document.body.dataset.page !== "login") {
    return;
  }

  const loginForm = document.getElementById("loginForm");

  if (!loginForm) {
    return;
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    /* Get form values */
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const emailError = document.getElementById("loginEmailError");
    const passwordError = document.getElementById("loginPasswordError");
    const successMessage = document.getElementById("loginSuccessMessage");
    let isValid = true;

    /* Clear previous errors */
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.classList.add("hidden");

    /* Validate email format */
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    /* Validate password length */
    if (password.length < 8) {
      passwordError.textContent = "Password must be at least 8 characters long.";
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    /* Show success message and redirect after 1.5 seconds */
    successMessage.classList.remove("hidden");
    loginForm.reset();
    
    setTimeout(() => {
      window.location.href = "index.html#home";
    }, 1500);
  });
}

/* ===== FEEDBACK PAGE ===== */
/* Manages feedback form with rating system */
function initializeFeedbackPage() {
  if (document.body.dataset.page !== "feedback") {
    return;
  }

  const feedbackForm = document.getElementById("feedbackForm");

  initializeRatingStars();

  if (!feedbackForm) {
    return;
  }

  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();

    /* Get form values */
    const name = document.getElementById("feedbackName").value.trim();
    const service = document.getElementById("feedbackService").value;
    const message = document.getElementById("feedbackMessage").value.trim();
    const successMessage = document.getElementById("feedbackSuccessMessage");
    let isValid = true;

    /* Clear previous errors and messages */
    clearFeedbackErrors();
    successMessage.classList.add("hidden");

    /* Validate form fields */
    if (name.length < 2) {
      showError("feedbackNameError", "Please enter your name.");
      isValid = false;
    }

    if (!service) {
      showError("feedbackServiceError", "Please select the service used.");
      isValid = false;
    }

    if (!currentRating) {
      showError("feedbackRatingError", "Please choose a rating.");
      isValid = false;
    }

    if (message.length < 10) {
      showError("feedbackMessageError", "Please enter at least 10 characters.");
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    /* Show success and reset form */
    successMessage.classList.remove("hidden");
    feedbackForm.reset();
    currentRating = 0;
    updateStarSelection();
    document.getElementById("ratingValue").textContent = "No rating selected";
  });
}

/* ===== RATING SYSTEM ===== */
/* Initializes interactive star rating component */
function initializeRatingStars() {
  document.querySelectorAll(".star-btn").forEach((button) => {
    button.addEventListener("click", () => {
      currentRating = Number(button.dataset.rating);
      updateStarSelection();
      document.getElementById("ratingValue").textContent = `${currentRating} out of 5 stars selected`;
      document.getElementById("feedbackRatingError").textContent = "";
    });
  });
}

/* Update star visual state based on rating */
function updateStarSelection() {
  document.querySelectorAll(".star-btn").forEach((button) => {
    const rating = Number(button.dataset.rating);
    button.classList.toggle("active", rating <= currentRating);
  });
}

/* ===== ERROR HANDLING UTILITIES ===== */
/* Clear feedback form errors */
function clearFeedbackErrors() {
  ["feedbackNameError", "feedbackServiceError", "feedbackRatingError", "feedbackMessageError"].forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = "";
    }
  });
}

/* Clear booking form errors */
function resetBookingErrors() {
  showError("bookingDateError", "");
  showError("timeSlotError", "");
}

/* Display error message for a specific field */
function showError(id, message) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = message;
  }
}

/* ===== MODAL MANAGEMENT ===== */
/* Open modal with animation */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }
}

/* Close modal with animation */
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
}

/* ===== STATUS & FORMATTING UTILITIES ===== */
/* Get CSS class for booking status badge */
function getStatusClass(status) {
  if (status === "Completed") {
    return "status-completed";
  }

  if (status === "In Progress") {
    return "status-progress";
  }

  return "status-pending";
}

/* Format date to readable string */
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* ===== LOCAL STORAGE FUNCTIONS ===== */
/* Load bookings from localStorage */
function loadTrackedBookings() {
  const storedBookings = localStorage.getItem(BOOKINGS_STORAGE_KEY);

  if (!storedBookings) {
    return [];
  }

  try {
    const parsedBookings = JSON.parse(storedBookings);

    if (Array.isArray(parsedBookings)) {
      return parsedBookings.filter((booking) => booking && booking.bookingId);
    }

    if (parsedBookings && typeof parsedBookings === "object") {
      if (Array.isArray(parsedBookings.bookings)) {
        return parsedBookings.bookings.filter((booking) => booking && booking.bookingId);
      }

      if (parsedBookings.bookingId) {
        return [parsedBookings];
      }
    }
  } catch (error) {
    return [];
  }

  return [];
}

/* Save bookings to localStorage */
function saveTrackedBookings() {
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(trackedBookings));
}
