(function () {
  // 1. Mega Drawers
  var triggers = document.querySelectorAll("[data-mega]");
  var drawers = document.querySelectorAll(".mega-drawer");
  var backdrop = document.getElementById("megaBackdrop");

  function closeMegas() {
    triggers.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    drawers.forEach(function (d) { d.classList.remove("open"); });
    if (backdrop) backdrop.classList.remove("open");
  }

  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById("mega-" + btn.dataset.mega);
      if (!target) return;
      var isOpen = target.classList.contains("open");
      closeMegas();
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        target.classList.add("open");
        if (backdrop) backdrop.classList.add("open");
      }
    });
  });

  if (backdrop) backdrop.addEventListener("click", closeMegas);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMegas();
  });

  // 2. Mobile Drawer
  var mobileToggle = document.getElementById("mobileToggle");
  var mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", function () {
      var open = mobileDrawer.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 3. Generic Tab Groups ([data-tab-group] or explicit data attributes)
  function setupTabs(btnAttr, panePrefix, useDataPanel) {
    var btns = document.querySelectorAll("[" + btnAttr + "]");
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute(btnAttr);
        btns.forEach(function (b) {
          b.classList.remove("active");
          if (b.hasAttribute("aria-selected")) b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        if (btn.hasAttribute("aria-selected")) btn.setAttribute("aria-selected", "true");

        if (useDataPanel) {
          document.querySelectorAll("[" + useDataPanel + "]").forEach(function (p) {
            p.classList.toggle("active", p.getAttribute(useDataPanel) === key);
          });
        } else {
          document.querySelectorAll('[id^="' + panePrefix + '"]').forEach(function (p) {
            p.classList.toggle("active", p.id === panePrefix + key);
          });
        }
      });
    });
  }

  setupTabs("data-hero-tab", "hero-pane-");
  setupTabs("data-org-tab", "org-pane-");
  setupTabs("data-case", null, "data-case-panel");
  setupTabs("data-svc-tab", "svc-pane-");

  // 4. Filterable Grids (Stack / Products / Insights)
  document.querySelectorAll("[data-filter-group]").forEach(function (rail) {
    var gridId = rail.getAttribute("data-filter-group");
    var grid = document.getElementById(gridId);
    if (!grid) return;
    var buttons = rail.querySelectorAll("[data-filter]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        grid.querySelectorAll("[data-tags]").forEach(function (card) {
          var tags = (card.getAttribute("data-tags") || "").split(",");
          if (val === "all" || tags.indexOf(val) !== -1) card.classList.remove("hidden");
          else card.classList.add("hidden");
        });
      });
    });
  });

  // 5. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // 6. Preview Inquiry Form Validation
  var form = document.getElementById("inquiryForm");
  var status = document.getElementById("inquiryStatus");
  if (form && status) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var name = form.fullName.value.trim();
      var email = form.email.value.trim();
      var type = form.projectType.value.trim();
      var msg = form.message.value.trim();
      var consent = form.consent.checked;
      if (name.length < 2 || email.indexOf("@") === -1 || !type || msg.length < 20 || !consent) {
        status.textContent = "Please complete name, valid email, scope, a 20+ character project brief, and consent.";
        status.classList.add("show", "err");
        return;
      }
      status.textContent = "Preview validated! In Next.js production this submits directly to POST /api/inquiries/project with MongoDB persistence.";
      status.classList.add("show", "ok");
      form.reset();
    });
  }
})();
