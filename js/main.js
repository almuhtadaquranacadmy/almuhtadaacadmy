document.addEventListener("DOMContentLoaded", () => {
  // Update footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Course category filters
  const filterTabs = document.querySelectorAll(".filter-tab");
  const courseCards = document.querySelectorAll(".course-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.filter;

      filterTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      courseCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Currency switcher for fee plans
  const currencyBtns = document.querySelectorAll(".currency-btn");
  const priceAmounts = document.querySelectorAll(".price-card__amount");
  const currencySymbols = {
    USD: "$",
    GBP: "£",
    PKR: "₨",
  };

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currency = btn.dataset.currency;
      currencyBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      priceAmounts.forEach((amountEl) => {
        const key = currency.toLowerCase();
        const rawVal = amountEl.dataset[key];
        const valueEl = amountEl.querySelector(".price-value");
        if (rawVal && valueEl) {
          const formatted = Number(rawVal).toLocaleString();
          valueEl.textContent = `${currencySymbols[currency]}${formatted}`;
        }
      });
    });
  });

  // Pre-fill trial form when clicking a Course or Plan CTA
  const courseSelect = document.getElementById("courseSelect");
  const planSelect = document.getElementById("planSelect");
  const trialSection = document.getElementById("trial-form");

  document.querySelectorAll(".enroll-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (courseSelect && btn.dataset.course) {
        courseSelect.value = btn.dataset.course;
      }
      trialSection?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("studentName")?.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll(".plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (planSelect && btn.dataset.plan) {
        planSelect.value = btn.dataset.plan;
      }
      trialSection?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("studentName")?.focus({ preventScroll: true });
    });
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    questionBtn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Trial Booking Form Validation & WhatsApp Message Builder
  const form = document.getElementById("trialBookingForm");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");
  const successSummary = document.getElementById("successSummary");
  const whatsappSendBtn = document.getElementById("whatsappSendBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");

  // Placeholder WhatsApp number — academy owner can replace with their real number (without '+' or spaces)
  const ACADEMY_WHATSAPP = "923000000000";

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formError || !formSuccess || !successSummary || !whatsappSendBtn) return;

    const studentName = document.getElementById("studentName").value.trim();
    const studentAge = document.getElementById("studentAge").value.trim();
    const parentEmail = document.getElementById("parentEmail").value.trim();
    const whatsappNumber = document.getElementById("whatsappNumber").value.trim();
    const selectedCourse = document.getElementById("courseSelect").value;
    const selectedPlan = document.getElementById("planSelect").value;
    const teacherPref = document.getElementById("teacherPref").value;
    const timezone = document.getElementById("countryTimezone").value.trim() || "Flexible";
    const notes = document.getElementById("studentNotes").value.trim() || "None";

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail);

    if (!studentName || !studentAge || !emailValid || !whatsappNumber || !selectedCourse) {
      formError.textContent =
        "Please fill in the student name, age, a valid email address, WhatsApp number, and preferred course.";
      formError.hidden = false;
      return;
    }

    formError.hidden = true;

    const summaryText = `Assalamu Alaikum! Trial request for ${studentName} (Age ${studentAge}) in "${selectedCourse}" (${selectedPlan}, ${teacherPref}) has been prepared.`;
    successSummary.textContent = summaryText;

    const waMessage = [
      "Assalamu Alaikum! I would like to book a 3-Day Free Trial at Al-Muhtada Quran Academy.",
      `• Student Name: ${studentName}`,
      `• Age: ${studentAge}`,
      `• Course: ${selectedCourse}`,
      `• Schedule: ${selectedPlan}`,
      `• Tutor Preference: ${teacherPref}`,
      `• Country / Time: ${timezone}`,
      `• Email: ${parentEmail}`,
      `• WhatsApp: ${whatsappNumber}`,
      `• Notes: ${notes}`,
    ].join("\n");

    whatsappSendBtn.href = `https://wa.me/${ACADEMY_WHATSAPP}?text=${encodeURIComponent(waMessage)}`;

    form.hidden = true;
    formSuccess.hidden = false;
  });

  resetFormBtn?.addEventListener("click", () => {
    form?.reset();
    if (form) form.hidden = false;
    if (formSuccess) formSuccess.hidden = true;
  });

  // Back to top visibility
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  });
});
