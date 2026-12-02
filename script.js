/* ==========================================================
   Confidential Craftworks: site script (vanilla JS, no dependencies)
   ========================================================== */

/* ---- REBRAND HERE --------------------------------------------------
   Change BRAND_NAME and every element marked data-brand updates.
   (Also update <title>, meta and OG tags in index.html; see README.md.) */
const BRAND_NAME = "Confidential Craftworks";

/* Services shown as checkboxes in the request form (keep in sync with the grid). */
const SERVICES = [
  "Personal Assistant",
  "Plumbing",
  "Electrical",
  "Carpentry",
  "Construction",
  "Heavy Machine Operation",
  "Automotive Technician",
  "Landscaping",
  "Handyman (\"Mr. Do It All\")",
  "Social Media Management",
  "Online Business Marketing & E-Commerce",
  "Chauffeur",
  "Chaperone",
  "Chef",
  "Maid",
  "Babysitter",
  "Companion",
  "Interior Decorator",
  "Property Maintenance & Management",
  "General Home/Car/Property Repair & Maintenance",
  "Personal Shopping (shoes, outfits, cars)",
  "Parts & Item Finder",
  "Project Supervision & Staffing",
  "Something else / not sure"
];

(function () {
  "use strict";

  // Brand + year
  document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = BRAND_NAME; });
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header shadow on scroll
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var toggleLabel = toggle.querySelector(".sr-only");
  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggleLabel.textContent = open ? "Close menu" : "Open menu";
  }
  toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setNav(false); toggle.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 960) setNav(false); });

  // Build service checkboxes
  var checks = document.getElementById("service-checks");
  SERVICES.forEach(function (name, i) {
    var label = document.createElement("label");
    label.className = "check";
    var input = document.createElement("input");
    input.type = "checkbox";
    input.name = "services";
    input.value = name;
    input.id = "svc-" + i;
    label.appendChild(input);
    label.appendChild(document.createTextNode(" " + name));
    checks.appendChild(label);
  });

  // City "Other"
  var city = document.getElementById("r-city");
  var otherWrap = document.getElementById("r-city-other-wrap");
  city.addEventListener("change", function () {
    otherWrap.hidden = city.value !== "Other";
    if (!otherWrap.hidden) document.getElementById("r-city-other").focus();
  });

  // Helpers
  function val(form, name) { var el = form.elements[name]; return el ? String(el.value || "").trim() : ""; }
  function showError(box, msgs, fields) {
    box.innerHTML = "";
    var p = document.createElement("span");
    p.textContent = "Almost there: " + msgs.join(" ");
    box.appendChild(p);
    box.hidden = false;
    if (fields[0]) fields[0].focus();
  }
  function clearInvalid(form) {
    form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
  }
  function line(label, value) { return value ? label + ": " + value : null; }
  function stamp() {
    return new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
  }

  // Request form
  var rForm = document.getElementById("request-form");
  var rErr = document.getElementById("request-error");
  var rSum = document.getElementById("request-summary");
  var rText = document.getElementById("request-summary-text");

  rForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearInvalid(rForm);
    rErr.hidden = true;
    var msgs = [], bad = [];
    var name = val(rForm, "name");
    var pref = (rForm.querySelector('input[name="contactPref"]:checked') || {}).value || "";
    var phone = val(rForm, "phone");
    var email = val(rForm, "email");
    var cityVal = val(rForm, "city");
    var cityOther = val(rForm, "cityOther");
    var services = Array.prototype.map.call(rForm.querySelectorAll('input[name="services"]:checked'), function (c) { return c.value; });
    var desc = val(rForm, "description");

    if (!name) { msgs.push("Add your name."); bad.push(rForm.elements.name); }
    if ((pref === "Call" || pref === "Text") && !phone) { msgs.push("Add a phone number so I can " + pref.toLowerCase() + " you."); bad.push(rForm.elements.phone); }
    if (pref === "Email" && !email) { msgs.push("Add an email address."); bad.push(rForm.elements.email); }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msgs.push("Double-check that email address."); bad.push(rForm.elements.email); }
    if (!cityVal) { msgs.push("Pick your city."); bad.push(city); }
    if (!services.length) { msgs.push("Choose at least one service (\"Something else\" works too)."); bad.push(document.getElementById("svc-0")); }
    if (!desc) { msgs.push("Tell me a bit about the job."); bad.push(rForm.elements.description); }

    if (msgs.length) {
      bad.forEach(function (el) { if (el && el.type !== "checkbox") el.setAttribute("aria-invalid", "true"); });
      showError(rErr, msgs, bad);
      rSum.hidden = true;
      return;
    }

    var cityOut = cityVal === "Other" ? ("Other" + (cityOther ? " (" + cityOther + ")" : "")) : cityVal;
    var lines = [
      "SERVICE REQUEST: " + BRAND_NAME,
      "Submitted: " + stamp(),
      "--------------------------------",
      line("Name", name),
      line("Preferred contact", pref),
      line("Phone", phone),
      line("Email", email),
      line("City", cityOut),
      line("Timing", val(rForm, "timing")),
      line("Budget", val(rForm, "budget") || "Not specified"),
      "",
      "Services needed:",
      services.map(function (s) { return "  - " + s; }).join("\n"),
      "",
      "Details:",
      desc
    ].filter(function (l) { return l !== null; });

    rText.textContent = lines.join("\n");
    rSum.hidden = false;
    rSum.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  rForm.addEventListener("reset", function () {
    clearInvalid(rForm);
    rErr.hidden = true;
    rSum.hidden = true;
    otherWrap.hidden = true;
  });

  // Join form
  var jForm = document.getElementById("join-form");
  var jErr = document.getElementById("join-error");
  var jSum = document.getElementById("join-summary");
  var jText = document.getElementById("join-summary-text");

  jForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearInvalid(jForm);
    jErr.hidden = true;
    var msgs = [], bad = [];
    var name = val(jForm, "name"), contact = val(jForm, "contact"), skills = val(jForm, "skills");
    if (!name) { msgs.push("Add your name."); bad.push(jForm.elements.name); }
    if (!contact) { msgs.push("Add a phone or email."); bad.push(jForm.elements.contact); }
    if (!skills) { msgs.push("Tell me your trade or skills."); bad.push(jForm.elements.skills); }
    if (msgs.length) {
      bad.forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
      showError(jErr, msgs, bad);
      jSum.hidden = true;
      return;
    }
    var lines = [
      "PRO INTEREST: " + BRAND_NAME,
      "Submitted: " + stamp(),
      "--------------------------------",
      line("Name", name),
      line("Contact", contact),
      line("Trade / skills", skills),
      line("Based in", val(jForm, "city")),
      val(jForm, "about") ? "\nAbout me:\n" + val(jForm, "about") : null
    ].filter(function (l) { return l !== null; });
    jText.textContent = lines.join("\n");
    jSum.hidden = false;
    jSum.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Copy buttons (Clipboard API with execCommand fallback)
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function flash(btn, msg) {
    var orig = btn.dataset.label || btn.textContent;
    btn.dataset.label = orig;
    btn.textContent = msg;
    btn.classList.add("copied");
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.textContent = orig; btn.classList.remove("copied"); }, 2000);
  }
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.getElementById(btn.dataset.copyTarget).textContent;
      function done(ok) {
        if (ok) { flash(btn, "Copied!"); }
        else {
          flash(btn, "Select & copy");
          var range = document.createRange();
          range.selectNodeContents(document.getElementById(btn.dataset.copyTarget));
          var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        }
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      } else {
        done(fallbackCopy(text));
      }
    });
  });
})();
