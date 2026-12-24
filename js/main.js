/* ==========================================================================
   Pahari Natural Shilajeet — Shared storefront UI
   Cart drawer, mobile menu, search, quality dialog, toast, FAQ, reveal.
   Depends on window.PahariStore (js/store.js).
   ========================================================================== */
(function () {
  "use strict";

  var S = window.PahariStore;
  if (!S) return;

  var I = S.ICONS;
  var activeLayer = null;
  var toastTimer = null;
  var bumpNext = false;
  var prefersReduced = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var MOBILE_NAV = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "shop", label: "Shop all jars", href: "shop.html" },
    { key: "story", label: "Our story", href: "index.html#story" },
    { key: "purity", label: "Purity & lab", href: "index.html#purity" },
    { key: "ritual", label: "How to use", href: "index.html#ritual" },
    { key: "reviews", label: "Reviews", href: "index.html#reviews" },
    { key: "faq", label: "FAQ", href: "index.html#faq" },
    { key: "policies", label: "Policies & contact", href: "policies.html" }
  ];

  function overlayMarkup() {
    var page = document.body.getAttribute("data-page") || "";
    var menuLinks = MOBILE_NAV.map(function (item, index) {
      var current = item.key === page ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + current + ">" + item.label +
        "<span>" + String(index + 1).padStart(2, "0") + "</span></a>";
    }).join("");

    return [
      '<div class="scrim" data-scrim></div>',

      /* Mobile menu */
      '<aside class="mobile-menu" id="mobile-menu" aria-label="Site menu" aria-hidden="true">',
      '  <div class="mobile-menu__head">',
      '    <a class="brand" href="index.html">',
      '      <img class="brand__mark" src="assets/logo-mark-light.svg" width="38" height="38" alt="">',
      '      <span class="brand__text"><span class="brand__name">PAHARI</span><span class="brand__sub">NATURAL SHILAJIT</span></span>',
      "    </a>",
      '    <button type="button" class="icon-btn" data-menu-close aria-label="Close menu">' + I.close + "</button>",
      "  </div>",
      '  <nav class="mobile-menu__links" aria-label="Mobile">' + menuLinks + "</nav>",
      '  <div class="mobile-menu__foot">',
      "    <p>Free cash on delivery across Pakistan. 7-day purity guarantee with free replacement.</p>",
      '    <button type="button" class="btn btn--outline btn--full" data-search-open>' + I.search + " Search products</button>",
      '    <a class="btn btn--primary btn--full" data-wa-direct href="#" target="_blank" rel="noopener">' + I.whatsapp + " WhatsApp Order</a>",
      "  </div>",
      "</aside>",

      /* Cart drawer */
      '<aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">',
      '  <div class="drawer-head">',
      '    <h2>Your bag <span class="drawer-head__count" data-cart-count-label></span></h2>',
      '    <button type="button" class="icon-btn" data-cart-close aria-label="Close bag">' + I.close + "</button>",
      "  </div>",
      '  <div class="drawer-perk">' + I.truck2 + "<span>Free cash on delivery across Pakistan — pay when it arrives</span></div>",
      '  <div class="cart-items" data-cart-items></div>',
      '  <div class="drawer-foot" data-cart-foot hidden>',
      '    <div class="drawer-total"><span>Subtotal</span><strong data-cart-subtotal>Rs 0</strong></div>',
      '    <p class="drawer-note">Delivery is free. Pay cash on arrival anywhere in Pakistan, or by EasyPaisa in advance.</p>',
      '    <a class="btn btn--gold btn--lg btn--full" href="checkout.html">Proceed to checkout</a>',
      '    <a class="drawer-help" data-wa-cart href="#" target="_blank" rel="noopener">or send your bag on WhatsApp</a>',
      "  </div>",
      "</aside>",

      /* Search modal */
      '<div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-label="Search products" aria-hidden="true">',
      '  <div class="search-panel">',
      '    <form class="search-form" role="search" data-search-form>',
      "      " + I.search,
      '      <label class="sr-only" for="search-input">Search products</label>',
      '      <input class="search-input" id="search-input" type="search" placeholder="Search jars, sizes…" autocomplete="off" data-search-input>',
      '      <button type="button" class="icon-btn" data-search-close aria-label="Close search">' + I.close + "</button>",
      "    </form>",
      '    <div class="search-hints"><span>Try</span>',
      '      <button type="button" class="search-chip" data-search-chip="10 g">10 g</button>',
      '      <button type="button" class="search-chip" data-search-chip="20 g">20 g</button>',
      '      <button type="button" class="search-chip" data-search-chip="50 g">50 g</button>',
      '      <button type="button" class="search-chip" data-search-chip="popular">Most popular</button>',
      '      <button type="button" class="search-chip" data-search-chip="family">Family pack</button>',
      "    </div>",
      '    <div class="search-results" data-search-results></div>',
      "  </div>",
      "</div>",

      /* Quality dialog */
      '<dialog class="quality-dialog" id="quality-dialog" aria-labelledby="quality-title">',
      '  <div class="quality-dialog__scroll">',
      '    <div class="quality-dialog__top">',
      "      <div>",
      '        <p class="eyebrow">Purity &amp; lab test</p>',
      '        <h2 id="quality-title">Purity you can <em class="accent">ask about.</em></h2>',
      "      </div>",
      '      <button type="button" class="icon-btn icon-btn--bordered" data-quality-close aria-label="Close purity details">' + I.close + "</button>",
      "    </div>",
      '    <p class="quality-dialog__lead">We would rather answer a straight question than show off a glossy badge. Here is exactly what we can stand behind — and what you should ask us for.</p>',
      '    <div class="quality-grid">',
      '      <div class="quality-item">' + I.checkCircle.replace("<svg ", '<svg class="quality-item__icon" ') + "<div><strong>100% natural resin</strong><p>Sun-dried, hand-filtered shilajit from high-altitude Gilgit-Baltistan. One ingredient, nothing added to stretch the jar.</p></div></div>",
      '      <div class="quality-item">' + I.checkCircle.replace("<svg ", '<svg class="quality-item__icon" ') + "<div><strong>Lab-tested for 99.9% purity</strong><p>Our resin is lab-tested for purity. Ask on WhatsApp and we will send the certificate of analysis (COA) for your batch.</p></div></div>",
      '      <div class="quality-item">' + I.checkCircle.replace("<svg ", '<svg class="quality-item__icon" ') + "<div><strong>7-Day Purity Guarantee — Free Replacement</strong><p>Not satisfied with the purity? Message us within 7 days of delivery and we will replace the jar free of charge. Replacement only — no cash refunds.</p></div></div>",
      '      <div class="quality-item">' + I.checkCircle.replace("<svg ", '<svg class="quality-item__icon" ') + "<div><strong>Free COD across Pakistan</strong><p>Pay cash to the courier when your parcel arrives. No advance payment needed. EasyPaisa is available if you prefer to pay first.</p></div></div>",
      "    </div>",
      '    <div class="quality-dialog__note">' + I.checkCircle + "<p><strong>Our promise on lab evidence:</strong> we only share the real, unedited certificate for your batch — never a stock image that doesn’t belong to your jar. If we can’t show it, we won’t claim it.</p></div>",
      '    <div class="quality-dialog__actions">',
      '      <a class="btn btn--gold" data-wa-lab href="#" target="_blank" rel="noopener">' + I.whatsapp + " Ask for the lab report</a>",
      '      <button type="button" class="btn btn--outline" data-quality-close>Back to the site</button>',
      "    </div>",
      "  </div>",
      "</dialog>",

      /* Toast */
      '<div class="toast" role="status" aria-live="polite" data-toast></div>',

      /* Floating WhatsApp */
      '<a class="wa-float" data-wa-direct href="#" target="_blank" rel="noopener" aria-label="Order on WhatsApp">' + I.whatsapp + "</a>"
    ].join("\n");
  }

  /* ---------- Toast & clipboard ---------- */
  function toast(message) {
    var el = qs("[data-toast]");
    if (!el) return;
    el.innerHTML = I.checkCircle + "<span>" + S.escapeHtml(message) + "</span>";
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("is-visible"); }, 2800);
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  function copyText(text, okMessage) {
    function done(ok) {
      toast(ok ? (okMessage || "Copied to clipboard") : "Couldn’t copy automatically — please copy it manually");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }

  /* ---------- Layers (drawer / menu / search) ---------- */
  function openLayer(el, opts) {
    if (!el) return;
    if (activeLayer) closeLayer(true);
    opts = opts || {};
    activeLayer = { el: el, kind: opts.kind || "", returnFocus: document.activeElement };
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (opts.scrim !== false) {
      var scrim = qs("[data-scrim]");
      if (scrim) scrim.classList.add("is-open");
    }
    document.body.classList.add("no-scroll");
    window.setTimeout(function () {
      var target = opts.focus ? qs(opts.focus, el) : null;
      if (target) target.focus();
    }, 80);
  }

  function closeLayer(silent) {
    if (!activeLayer) return;
    var layer = activeLayer;
    var scrim = qs("[data-scrim]");
    activeLayer = null;
    layer.el.classList.remove("is-open");
    layer.el.setAttribute("aria-hidden", "true");
    if (scrim) scrim.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (!silent && layer.returnFocus && typeof layer.returnFocus.focus === "function") {
      layer.returnFocus.focus();
    }
  }

  function onKeydown(e) {
    if (e.key === "Escape" && activeLayer) {
      e.preventDefault();
      closeLayer();
      return;
    }
    if (e.key !== "Tab" || !activeLayer) return;
    var focusables = qsa('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', activeLayer.el)
      .filter(function (node) { return node.offsetWidth > 0 || node.offsetHeight > 0 || node === document.activeElement; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var inside = activeLayer.el.contains(document.activeElement);
    if (e.shiftKey && (document.activeElement === first || !inside)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- Cart UI ---------- */
  function cartItemMarkup(line) {
    var p = line.product;
    var name = S.escapeHtml(p.name);
    var href = "product.html?id=" + encodeURIComponent(p.id);
    return [
      '<article class="cart-item" data-cart-id="' + p.id + '">',
      '  <a class="cart-item__img" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + p.image + '" alt="" width="68" height="82" loading="lazy"></a>',
      '  <div class="cart-item__main">',
      '    <a class="cart-item__title" href="' + href + '">' + name + "</a>",
      '    <p class="cart-item__meta">' + S.formatPKR(p.price) + " each · Free COD</p>",
      '    <div class="qty" role="group" aria-label="Quantity for ' + name + '">',
      '      <button type="button" data-cart-dec aria-label="Decrease quantity of ' + name + '"' + (line.qty <= 1 ? " disabled" : "") + ">−</button>",
      '      <input type="number" data-cart-input inputmode="numeric" pattern="[0-9]*" min="1" max="' + S.CONFIG.maxQty + '" value="' + line.qty + '" aria-label="Quantity of ' + name + '">',
      '      <button type="button" data-cart-inc aria-label="Increase quantity of ' + name + '"' + (line.qty >= S.CONFIG.maxQty ? " disabled" : "") + ">+</button>",
      "    </div>",
      "  </div>",
      '  <div class="cart-item__end">',
      '    <span class="cart-item__price">' + S.formatPKR(line.lineTotal) + "</span>",
      '    <button type="button" class="cart-item__remove" data-cart-remove aria-label="Remove ' + name + ' from bag">' + I.trash + '<span class="cart-item__remove-label">Remove</span></button>',
      "  </div>",
      "</article>"
    ].join("");
  }

  function renderCartUI(opts) {
    opts = opts || {};
    var drawer = qs("#cart-drawer");
    if (!drawer) return;
    var cart = S.getCart();
    var lines = S.getCartLines(cart);
    var count = cart.reduce(function (sum, entry) { return sum + entry.qty; }, 0);
    var subtotal = lines.reduce(function (sum, line) { return sum + line.lineTotal; }, 0);

    qsa("[data-cart-count]").forEach(function (el) {
      el.textContent = String(count);
      el.setAttribute("data-empty", count === 0 ? "true" : "false");
      el.setAttribute("aria-label", count + (count === 1 ? " item" : " items") + " in bag");
      if (opts.bump) {
        el.classList.remove("is-bumped");
        void el.offsetWidth;
        el.classList.add("is-bumped");
      }
    });

    var countLabel = qs("[data-cart-count-label]", drawer);
    if (countLabel) countLabel.textContent = count ? "(" + count + ")" : "";

    var itemsEl = qs("[data-cart-items]", drawer);
    if (itemsEl) {
      if (!lines.length) {
        itemsEl.innerHTML =
          '<div class="cart-empty">' +
          '<span class="cart-empty__icon">' + I.bag + "</span>" +
          "<h3>Your bag is empty</h3>" +
          "<p>Add a jar of pure, sun-dried shilajit — free cash on delivery across Pakistan.</p>" +
          '<a class="btn btn--primary" href="shop.html">Shop the collection</a>' +
          "</div>";
      } else {
        itemsEl.innerHTML = lines.map(cartItemMarkup).join("");
      }
    }

    var foot = qs("[data-cart-foot]", drawer);
    if (foot) {
      foot.hidden = !lines.length;
      var subEl = qs("[data-cart-subtotal]", drawer);
      if (subEl) subEl.textContent = S.formatPKR(subtotal);
      var waCart = qs("[data-wa-cart]", drawer);
      if (waCart) waCart.href = S.waLink(S.cartMessage(lines, subtotal));
    }
  }

  function refocusCart(kind, id) {
    var drawer = qs("#cart-drawer");
    if (!drawer) return;
    var row = drawer.querySelector('[data-cart-id="' + id + '"]');
    if (!row) return;
    var target = row.querySelector(kind === "inc" ? "[data-cart-inc]" : "[data-cart-dec]");
    if (target && !target.disabled) { target.focus(); return; }
    var input = row.querySelector("[data-cart-input]");
    if (input) input.focus();
  }

  function bindCart() {
    var drawer = qs("#cart-drawer");
    if (!drawer) return;

    drawer.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      if (btn.hasAttribute("data-cart-close")) { closeLayer(); return; }
      var row = btn.closest("[data-cart-id]");
      if (!row) return;
      var id = row.getAttribute("data-cart-id");
      var product = S.getProduct(id);
      if (!product) return;
      var entry = S.getCart().filter(function (c) { return c.id === id; })[0];
      var current = entry ? entry.qty : 0;

      if (btn.hasAttribute("data-cart-inc")) {
        if (current >= S.CONFIG.maxQty) { toast("Maximum " + S.CONFIG.maxQty + " jars per order"); return; }
        S.setQty(id, current + 1);
        refocusCart("inc", id);
      } else if (btn.hasAttribute("data-cart-dec")) {
        if (current <= 1) return;
        S.setQty(id, current - 1);
        refocusCart("dec", id);
      } else if (btn.hasAttribute("data-cart-remove")) {
        S.removeFromCart(id);
        toast(product.name + " removed from bag");
        var closeBtn = qs("[data-cart-close]", drawer);
        if (closeBtn) closeBtn.focus();
      }
    });

    drawer.addEventListener("change", function (e) {
      var input = e.target.closest("[data-cart-input]");
      if (!input) return;
      var row = input.closest("[data-cart-id]");
      if (!row) return;
      var id = row.getAttribute("data-cart-id");
      var val = parseInt(input.value, 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > S.CONFIG.maxQty) {
        val = S.CONFIG.maxQty;
        toast("Maximum " + S.CONFIG.maxQty + " jars per order");
      }
      S.setQty(id, val);
      var next = drawer.querySelector('[data-cart-id="' + id + '"] [data-cart-input]');
      if (next) { next.focus(); if (next.select) next.select(); }
    });

    drawer.addEventListener("keydown", function (e) {
      var input = e.target.closest("[data-cart-input]");
      if (!input) return;
      if (e.key === "Enter") { e.preventDefault(); input.blur(); }
    });
  }

  function openCart() {
    renderCartUI();
    openLayer(qs("#cart-drawer"), { kind: "cart", focus: "[data-cart-close]" });
  }

  /* ---------- Search ---------- */
  var searchIndex = S.PRODUCTS.map(function (p) {
    var keywords = [p.name, p.size, p.pack, p.short, p.description, p.meta.join(" "), p.popular ? "popular bestseller most popular" : "", p.id === "shilajeet-50g" ? "family pack value" : ""].join(" ").toLowerCase();
    return { product: p, keywords: keywords };
  });

  function renderSearchResults(query) {
    var resultsEl = qs("[data-search-results]");
    if (!resultsEl) return;
    var q = String(query || "").trim().toLowerCase();
    var tokens = q.split(/\s+/).filter(Boolean);
    var matches = searchIndex.filter(function (entry) {
      return tokens.every(function (token) { return entry.keywords.indexOf(token) !== -1; });
    });
    if (!matches.length) {
      resultsEl.innerHTML = '<p class="search-empty">No jars match “' + S.escapeHtml(q) + '”. Try “10 g”, “20 g”, “50 g” or “family”.</p>';
      return;
    }
    resultsEl.innerHTML = matches.map(function (entry) {
      var p = entry.product;
      return [
        '<a class="search-result" href="product.html?id=' + encodeURIComponent(p.id) + '">',
        '  <span class="search-result__img"><img src="' + p.image + '" alt="" width="52" height="62" loading="lazy"></span>',
        '  <span class="search-result__info"><strong>' + S.escapeHtml(p.name) + "</strong><span>" + S.escapeHtml(p.pack) + " · " + S.escapeHtml(p.lasts) + "</span></span>",
        '  <span class="search-result__price">' + S.formatPKR(p.price) + "</span>",
        "</a>"
      ].join("");
    }).join("");
  }

  function openSearch() {
    var modal = qs("#search-modal");
    if (!modal) return;
    openLayer(modal, { kind: "search", scrim: false, focus: "[data-search-input]" });
    var input = qs("[data-search-input]", modal);
    renderSearchResults(input ? input.value : "");
    window.setTimeout(function () { if (input) { input.focus(); if (input.select) input.select(); } }, 90);
  }

  function bindSearch() {
    var modal = qs("#search-modal");
    if (!modal) return;
    var input = qs("[data-search-input]", modal);
    var form = qs("[data-search-form]", modal);
    if (input) {
      input.addEventListener("input", function () { renderSearchResults(input.value); });
    }
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); renderSearchResults(input ? input.value : ""); });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) { closeLayer(); return; }
      var chip = e.target.closest("[data-search-chip]");
      if (chip && input) {
        input.value = chip.getAttribute("data-search-chip");
        renderSearchResults(input.value);
        input.focus();
        return;
      }
      if (e.target.closest("[data-search-close]")) { closeLayer(); return; }
      if (e.target.closest("a.search-result")) { closeLayer(true); }
    });

    modal.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target === input) {
        var first = qs("a.search-result", modal);
        if (first) { e.preventDefault(); first.click(); }
      }
    });
  }

  /* ---------- Quality dialog ---------- */
  function openQuality() {
    var dialog = qs("#quality-dialog");
    if (!dialog) return;
    if (activeLayer) closeLayer(true);
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeQuality() {
    var dialog = qs("#quality-dialog");
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
  }

  function bindQuality() {
    var dialog = qs("#quality-dialog");
    if (!dialog) return;
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeQuality();
      if (e.target.closest("[data-quality-close]")) closeQuality();
    });
  }

  /* ---------- Links & global click handling ---------- */
  function bindLinks(root) {
    qsa("[data-wa-direct]", root).forEach(function (a) {
      a.href = S.waLink(S.directMessage());
      if (!a.hasAttribute("target")) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
    });
    qsa("[data-wa-lab]", root).forEach(function (a) {
      a.href = S.waLink(S.labReportMessage());
      if (!a.hasAttribute("target")) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
    });
    qsa("[data-wa-ask]", root).forEach(function (a) {
      a.href = S.waLink("Assalam-o-Alaikum! I have a question about Pahari Natural Shilajeet.");
      if (!a.hasAttribute("target")) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
    });
  }

  function onDocumentClick(e) {
    var openMenu = e.target.closest("[data-menu-open]");
    if (openMenu) { openLayer(qs("#mobile-menu"), { kind: "menu", focus: "[data-menu-close]" }); return; }

    var closeMenu = e.target.closest("[data-menu-close]");
    if (closeMenu) { closeLayer(); return; }

    if (e.target.closest("[data-scrim]")) { closeLayer(); return; }

    var menuLink = e.target.closest(".mobile-menu__links a, .mobile-menu .brand");
    if (menuLink) {
      var href = menuLink.getAttribute("href") || "";
      var hash = href.indexOf("#") !== -1 ? href.split("#")[1] : "";
      var targetPath = href.split("#")[0];
      var currentPath = window.location.pathname.split("/").pop() || "index.html";
      var samePageAnchor = !!hash && (targetPath === "" || targetPath === currentPath);
      if (samePageAnchor) {
        e.preventDefault();
        closeLayer();
        var target = document.getElementById(hash);
        if (target) target.scrollIntoView();
        if (window.history && window.history.replaceState) window.history.replaceState(null, "", "#" + hash);
        return;
      }
      closeLayer(true);
      return;
    }

    var openSearchBtn = e.target.closest("[data-search-open]");
    if (openSearchBtn) {
      e.preventDefault();
      if (activeLayer) closeLayer(true);
      openSearch();
      return;
    }

    var cartCloseLink = e.target.closest("[data-cart-close]");
    if (cartCloseLink) { closeLayer(true); return; }

    var qualityOpen = e.target.closest("[data-quality-open]");
    if (qualityOpen) { e.preventDefault(); openQuality(); return; }

    var copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      e.preventDefault();
      copyText(copyBtn.getAttribute("data-copy"), copyBtn.getAttribute("data-copy-label") || "Copied to clipboard");
      return;
    }

    var addBtn = e.target.closest("[data-add-to-cart]");
    if (addBtn) {
      e.preventDefault();
      var id = addBtn.getAttribute("data-product-id");
      var product = S.getProduct(id);
      if (!product) return;
      var qty = 1;
      if (addBtn.hasAttribute("data-use-qty")) {
        var qtyInput = qs("[data-product-qty]");
        if (qtyInput) qty = qtyInput.value;
      }
      bumpNext = true;
      S.addToCart(id, qty);
      bumpNext = false;
      openCart();
      toast("Added to bag — " + product.name);
      return;
    }
  }

  /* ---------- Cart drawer open triggers ---------- */
  function bindCartTriggers() {
    qsa("[data-cart-open]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openCart();
      });
    });
  }

  function onCartEvent() {
    renderCartUI({ bump: bumpNext });
  }

  /* ---------- Header scroll shadow ---------- */
  function initHeader() {
    var header = qs(".site-header");
    if (!header) return;
    var update = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    qsa("[data-faq]").forEach(function (root) {
      var buttons = qsa(".faq-q", root);
      function setState(btn, open) {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (panel) panel.hidden = !open;
      }
      /* Without JavaScript every answer is visible; once the accordion is
         enhanced, keep only panels marked open in the markup. */
      buttons.forEach(function (btn) {
        setState(btn, btn.getAttribute("aria-expanded") === "true");
      });
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var isOpen = btn.getAttribute("aria-expanded") === "true";
          buttons.forEach(function (other) { setState(other, false); });
          if (!isOpen) setState(btn, true);
        });
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = qsa("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Reviews carousel ---------- */
  function initReviews() {
    qsa("[data-reviews]").forEach(function (root) {
      var track = qs("[data-reviews-track]", root);
      var prev = qs("[data-reviews-prev]", root);
      var next = qs("[data-reviews-next]", root);
      if (!track || !prev || !next) return;
      function step() {
        var card = qs(".review-card", track);
        return card ? card.getBoundingClientRect().width + 22 : 330;
      }
      function update() {
        var max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
      }
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -step(), behavior: prefersReduced() ? "auto" : "smooth" });
      });
      next.addEventListener("click", function () {
        track.scrollBy({ left: step(), behavior: prefersReduced() ? "auto" : "smooth" });
      });
      var t = null;
      track.addEventListener("scroll", function () {
        window.clearTimeout(t);
        t = window.setTimeout(update, 70);
      }, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  /* ---------- Init ---------- */
  function init() {
    document.documentElement.classList.add("js");
    var mount = document.createElement("div");
    mount.setAttribute("data-pahari-ui", "");
    mount.innerHTML = overlayMarkup();
    while (mount.firstChild) document.body.appendChild(mount.firstChild);

    bindLinks(document);
    bindCart();
    bindCartTriggers();
    bindSearch();
    bindQuality();
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKeydown);
    document.addEventListener("pahari:cart", onCartEvent);
    bindSearchTriggers();
    initHeader();
    initFaq();
    initReveal();
    initReviews();
    renderCartUI();
  }

  function bindSearchTriggers() {
    /* data-search-open is handled by delegation; nothing else needed */
  }

  window.PahariUI = {
    toast: toast,
    copyText: copyText,
    openCart: openCart,
    openSearch: openSearch,
    closeLayer: closeLayer,
    bindLinks: bindLinks,
    renderCartUI: renderCartUI,
    prefersReduced: prefersReduced
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
