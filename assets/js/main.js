/**
 * RelayFlow Marketing Portfolio — Main JS
 * Handles:
 * 1. Mobile navigation toggle
 * 2. Pricing billing toggle (Monthly vs Annual)
 * 3. GA4 Custom Event Tracking:
 *    - cta_click (button / link clicks with data-cta)
 *    - generate_lead (trial / demo form submission)
 *    - scroll_depth (25%, 50%, 75%, 90% milestones)
 */

(function () {
  "use strict";

  // Helper to safely send GA4 events even if gtag is blocked by adblockers
  function trackEvent(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
    // Helpful for interview demos in DevTools console
    console.info("[GA4 Event]", eventName, params || {});
  }

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. CTA Click Tracking (elements with data-cta attribute)
  document.querySelectorAll("[data-cta]").forEach(function (el) {
    el.addEventListener("click", function () {
      trackEvent("cta_click", {
        cta_name: el.getAttribute("data-cta"),
        cta_location: el.getAttribute("data-location") || "page",
        page_path: window.location.pathname
      });
    });
  });

  // 3. Pricing Billing Toggle
  const monthlyBtn = document.getElementById("btnMonthly");
  const annualBtn = document.getElementById("btnAnnual");
  const priceEls = document.querySelectorAll("[data-monthly][data-annual]");

  function setBilling(mode) {
    if (!monthlyBtn || !annualBtn) return;
    const isAnnual = mode === "annual";
    monthlyBtn.classList.toggle("active", !isAnnual);
    annualBtn.classList.toggle("active", isAnnual);
    priceEls.forEach(function (el) {
      el.textContent = isAnnual
        ? el.getAttribute("data-annual")
        : el.getAttribute("data-monthly");
    });
    trackEvent("pricing_toggle", { billing_cycle: mode });
  }

  if (monthlyBtn && annualBtn) {
    monthlyBtn.addEventListener("click", function () {
      setBilling("monthly");
    });
    annualBtn.addEventListener("click", function () {
      setBilling("annual");
    });
  }

  // 4. Lead Form Submission Tracking
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");
  if (leadForm && formStatus) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = (document.getElementById("workEmail") || {}).value || "";
      const teamSize = (document.getElementById("teamSize") || {}).value || "unknown";

      trackEvent("generate_lead", {
        form_id: "trial_signup",
        team_size: teamSize,
        value: 49,
        currency: "USD"
      });

      formStatus.textContent =
        "Thanks! Your 14-day RelayFlow trial link has been sent to " + email + ".";
      leadForm.reset();
    });
  }

  // 5. Scroll Depth Tracking (25%, 50%, 75%, 90%)
  const milestones = [25, 50, 75, 90];
  const fired = new Set();

  window.addEventListener(
    "scroll",
    function () {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const percent = Math.round((window.scrollY / docHeight) * 100);

      milestones.forEach(function (m) {
        if (percent >= m && !fired.has(m)) {
          fired.add(m);
          trackEvent("scroll_depth", {
            percent_scrolled: m,
            page_path: window.location.pathname
          });
        }
      });
    },
    { passive: true }
  );
})();
