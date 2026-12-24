/* ==========================================================================
   Pahari Natural Shilajeet — Checkout
   Validates the order form, saves the order on this device (localStorage),
   opens WhatsApp with a pre-filled order message and moves to the success page.
   Depends on window.PahariStore and window.PahariUI.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.PahariStore;
  if (!S) return;

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var form = qs("[data-checkout-form]");
  if (!form) return;

  var layout = qs("[data-checkout-layout]");
  var emptyPanel = qs("[data-checkout-empty]");
  var summaryItems = qs("[data-summary-items]");
  var summaryCount = qs("[data-summary-count]");
  var easypaisaBox = qs("[data-easypaisa-box]");
  var alertBox = qs("[data-form-alert]");
  var submitting = false;

  /* ---------- Summary ---------- */
  function summaryItemMarkup(line) {
    var p = line.product;
    return [
      '<div class="summary-item">',
      '  <span class="summary-item__img"><img src="' + p.image + '" alt="" width="58" height="67" loading="lazy"><span class="summary-item__qty" aria-hidden="true">' + line.qty + "</span></span>",
      '  <span><span class="summary-item__name">' + S.escapeHtml(p.name) + '</span><span class="summary-item__meta">Qty ' + line.qty + " · " + S.formatPKR(p.price) + " each</span></span>",
      '  <span class="summary-item__price">' + S.formatPKR(line.lineTotal) + "</span>",
      "</div>"
    ].join("");
  }

  function renderSummary() {
    if (submitting) return;
    var lines = S.getCartLines();
    var isEmpty = lines.length === 0;
    if (layout) layout.hidden = isEmpty;
    if (emptyPanel) emptyPanel.hidden = !isEmpty;
    if (isEmpty) return;

    var count = lines.reduce(function (sum, line) { return sum + line.qty; }, 0);
    var subtotal = lines.reduce(function (sum, line) { return sum + line.lineTotal; }, 0);
    if (summaryItems) summaryItems.innerHTML = lines.map(summaryItemMarkup).join("");
    if (summaryCount) summaryCount.textContent = count + (count === 1 ? " item" : " items");
    qsa("[data-summary-subtotal]").forEach(function (el) { el.textContent = S.formatPKR(subtotal); });
    qsa("[data-summary-total]").forEach(function (el) { el.textContent = S.formatPKR(subtotal); });
    qsa("[data-easypaisa-amount]").forEach(function (el) { el.textContent = S.formatPKR(subtotal); });
    /* keep checkout totals in sync if the user edits the bag in another tab */
    qsa("[data-summary-delivery]").forEach(function (el) { el.textContent = "Free"; });
  }

  /* ---------- Phone helper ---------- */
  function normalizePhone(value) {
    var digits = String(value || "").replace(/\D/g, "");
    if (digits.indexOf("0092") === 0) digits = digits.slice(4);
    else if (digits.indexOf("92") === 0 && digits.length === 12) digits = digits.slice(2);
    if (digits.length === 10 && digits.charAt(0) === "3") digits = "0" + digits;
    return digits;
  }

  /* ---------- Field validation ---------- */
  var VALIDATORS = {
    name: function (value) {
      var v = String(value || "").trim();
      if (v.length < 3) return "Please enter your full name.";
      if (!/[A-Za-z\u0600-\u06FF]/.test(v)) return "Please enter a valid name.";
      return "";
    },
    phone: function (value) {
      if (!/^03\d{9}$/.test(normalizePhone(value))) return "Enter a valid Pakistani mobile number, like 0300 1234567.";
      return "";
    },
    city: function (value) {
      if (String(value || "").trim().length < 2) return "Please enter your city.";
      return "";
    },
    address: function (value) {
      if (String(value || "").trim().length < 10) return "Please enter your complete address — house, street and area.";
      return "";
    },
    notes: function (value) {
      if (String(value || "").trim().length > 300) return "Please keep order notes under 300 characters.";
      return "";
    },
    agree: function (value, field) {
      if (!field || !field.checked) return "Please confirm your details and agree to the order policy.";
      return "";
    }
  };

  function fieldNode(name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function setError(name, message) {
    var field = fieldNode(name);
    var errEl = form.querySelector('[data-error-for="' + name + '"]');
    if (field && field.type !== "checkbox") {
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
    if (errEl) errEl.textContent = message || "";
  }

  function clearError(name) {
    if (form.querySelector('[data-error-for="' + name + '"]')) setError(name, "");
  }

  function showAlert(message) {
    if (!alertBox) return;
    alertBox.hidden = !message;
    alertBox.textContent = message || "";
  }

  qsa("input, textarea, select", form).forEach(function (field) {
    var name = field.getAttribute("name");
    if (!name) return;
    var handler = function () { clearError(name); if (alertBox && !alertBox.hidden) showAlert(""); };
    field.addEventListener("input", handler);
    field.addEventListener("change", handler);
  });

  /* ---------- Payment method ---------- */
  function syncPaymentUI() {
    var selected = form.querySelector('input[name="payment"]:checked');
    var isEasy = selected && selected.value === "easypaisa";
    if (easypaisaBox) easypaisaBox.hidden = !isEasy;
  }
  qsa('input[name="payment"]', form).forEach(function (radio) {
    radio.addEventListener("change", syncPaymentUI);
  });
  syncPaymentUI();

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitting) return;

    if (!S.getCart().length) {
      renderSummary();
      if (window.PahariUI && window.PahariUI.toast) window.PahariUI.toast("Your bag is empty — add a jar first");
      return;
    }

    var values = {
      name: form.elements.name ? form.elements.name.value : "",
      phone: form.elements.phone ? form.elements.phone.value : "",
      city: form.elements.city ? form.elements.city.value : "",
      address: form.elements.address ? form.elements.address.value : "",
      notes: form.elements.notes ? form.elements.notes.value : "",
      agree: form.elements.agree ? form.elements.agree.checked : false
    };

    var firstInvalid = null;
    var errorCount = 0;
    Object.keys(VALIDATORS).forEach(function (name) {
      var message = VALIDATORS[name](values[name], fieldNode(name));
      setError(name, message);
      if (message) {
        errorCount += 1;
        if (!firstInvalid) firstInvalid = name;
      }
    });

    if (errorCount) {
      showAlert("Please fix the highlighted " + (errorCount === 1 ? "field" : "fields") + " before placing your order.");
      var node = fieldNode(firstInvalid);
      if (node) {
        node.focus({ preventScroll: false });
        node.scrollIntoView({ block: "center", behavior: window.PahariUI && !window.PahariUI.prefersReduced() ? "smooth" : "auto" });
      }
      return;
    }

    showAlert("");
    var paymentEl = form.querySelector('input[name="payment"]:checked');
    var method = paymentEl && paymentEl.value === "easypaisa" ? "easypaisa" : "cod";

    var order = S.createOrder({
      cart: S.getCart(),
      customer: {
        name: values.name.trim(),
        phone: normalizePhone(values.phone),
        city: values.city.trim(),
        address: values.address.trim(),
        notes: values.notes.trim()
      },
      payment: { method: method }
    });

    if (!order.items.length) {
      renderSummary();
      return;
    }

    submitting = true;
    var submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      var label = submitBtn.querySelector("[data-submit-label]");
      if (label) label.textContent = "Opening WhatsApp…";
    }

    var link = S.waLink(S.orderMessage(order));
    S.clearCart();
    try {
      var opened = window.open(link, "_blank", "noopener");
      if (opened && typeof opened.opener === "undefined") { /* noopener tab opened */ }
    } catch (err) { /* popup blocked — the success page offers a reopen button */ }

    window.setTimeout(function () {
      window.location.href = "order-success.html?id=" + encodeURIComponent(order.id);
    }, 420);
  });

  document.addEventListener("pahari:cart", renderSummary);
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      submitting = false;
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        var label = submitBtn.querySelector("[data-submit-label]");
        if (label) label.textContent = "Place order on WhatsApp";
      }
      renderSummary();
    }
  });

  renderSummary();
})();
