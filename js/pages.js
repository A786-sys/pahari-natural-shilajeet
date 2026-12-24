/* ==========================================================================
   Pahari Natural Shilajeet — Page scripts
   Product detail page + order confirmation page.
   Depends on window.PahariStore and window.PahariUI.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.PahariStore;
  if (!S) return;
  var I = S.ICONS;
  var UI = window.PahariUI || {};

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Shared product card (used for related jars) ---------- */
  function cardHtml(p) {
    var href = "product.html?id=" + encodeURIComponent(p.id);
    var badge = p.badge
      ? '<span class="badge badge--gold product-card__badge">' + S.escapeHtml(p.badge) + "</span>"
      : "";
    var meta = p.meta.map(function (m) { return "<span>" + S.escapeHtml(m) + "</span>"; }).join("");
    return [
      '<article class="product-card" data-product-card data-id="' + p.id + '" data-price="' + p.price + '" data-order="' + p.order + '">',
      '  <a class="product-card__media" href="' + href + '" aria-label="View ' + S.escapeHtml(p.name) + '">',
      '    <img src="' + p.image + '" alt="' + S.escapeHtml(p.imageAlt) + '" width="1200" height="1500" loading="lazy" decoding="async">',
      "    " + badge,
      '    <span class="badge badge--glass product-card__size">' + S.escapeHtml(p.size) + "</span>",
      "  </a>",
      '  <div class="product-card__body">',
      '    <p class="product-card__kicker">' + S.escapeHtml(p.pack) + "</p>",
      '    <div class="product-card__title-row"><h3><a href="' + href + '">' + S.escapeHtml(p.name) + '</a></h3><span class="product-card__price">' + S.formatPKR(p.price) + "</span></div>",
      '    <p class="product-card__desc">' + S.escapeHtml(p.short) + "</p>",
      '    <div class="product-card__meta">' + meta + "</div>",
      '    <div class="product-card__actions">',
      '      <button type="button" class="btn btn--primary" data-add-to-cart data-product-id="' + p.id + '">Add to bag</button>',
      '      <a class="product-card__view" href="' + href + '" aria-label="View details for ' + S.escapeHtml(p.name) + '">' + I.arrowRight + "</a>",
      "    </div>",
      "  </div>",
      "</article>"
    ].join("");
  }

  /* ---------- Product detail ---------- */
  function initProductPage() {
    var root = document.getElementById("product-root");
    if (!root) return;

    var product = S.getProduct(S.getParam("id") || "");
    var crumb = qs("[data-product-crumb]");

    if (!product) {
      if (crumb) crumb.textContent = "Jar not found";
      root.innerHTML = [
        '<div class="product-missing">',
        '  <p class="eyebrow eyebrow--plain">Jar not found</p>',
        "  <h1>We couldn’t find that jar.</h1>",
        "  <p>It may have been moved, or the link is incomplete. Explore the collection, or message us on WhatsApp and we’ll help you choose the right size.</p>",
        '  <div class="product-missing__actions">',
        '    <a class="btn btn--gold btn--lg" href="shop.html">Shop the collection</a>',
        '    <a class="btn btn--outline btn--lg" data-wa-direct href="#" target="_blank" rel="noopener">' + I.whatsapp + " Order on WhatsApp</a>",
        "  </div>",
        "</div>"
      ].join("");
      if (UI.bindLinks) UI.bindLinks(root);
      document.title = "Jar not found — Pahari Natural Shilajeet";
      return;
    }

    document.title = product.name + " — Pahari Natural Shilajeet";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", product.description);
    if (crumb) crumb.textContent = product.name;

    var gallery = product.gallery.map(function (g, index) {
      return [
        '<button type="button" class="gallery-thumb' + (index === 0 ? " is-active" : "") + '" data-gallery-thumb',
        '  data-src="' + g.src + '" data-alt="' + S.escapeHtml(g.alt) + '" data-cover="' + (g.cover ? "true" : "false") + '"',
        '  aria-pressed="' + (index === 0 ? "true" : "false") + '" aria-label="Show ' + S.escapeHtml(g.label) + '">',
        '  <img src="' + g.src + '" alt="" width="320" height="260" loading="lazy" decoding="async">',
        '  <span class="gallery-thumb__label">' + S.escapeHtml(g.label) + "</span>",
        "</button>"
      ].join("");
    }).join("");

    var points = product.points.map(function (point) {
      return "<li>" + I.checkCircle + "<span>" + S.escapeHtml(point) + "</span></li>";
    }).join("");

    var first = product.gallery[0];

    root.innerHTML = [
      '<div class="product-detail">',
      '  <div class="product-gallery">',
      '    <div class="product-gallery__main">',
      '      <img data-gallery-main src="' + first.src + '" alt="' + S.escapeHtml(first.alt) + '" width="900" height="1125" fetchpriority="high" decoding="async">',
      "    </div>",
      '    <div class="product-gallery__thumbs" role="group" aria-label="Product images">' + gallery + "</div>",
      "  </div>",
      '  <div class="product-info">',
      '    <p class="eyebrow">' + S.escapeHtml(product.pack) + " · Pahari Natural Shilajeet</p>",
      "    <h1>" + S.escapeHtml(product.name) + "</h1>",
      '    <p class="product-info__subtitle">' + S.escapeHtml(product.lasts) + " · Pure Himalayan shilajit resin</p>",
      '    <div class="product-info__price"><strong>' + S.formatPKR(product.price) + "</strong><span>Free cash on delivery · " + S.escapeHtml(product.perGram) + "</span></div>",
      '    <p class="product-info__desc">' + S.escapeHtml(product.description) + "</p>",
      '    <ul class="product-info__points">' + points + "</ul>",
      '    <div class="buy-row">',
      '      <div class="qty" role="group" aria-label="Quantity">',
      '        <button type="button" data-product-dec aria-label="Decrease quantity">−</button>',
      '        <input type="number" data-product-qty value="1" min="1" max="' + S.CONFIG.maxQty + '" inputmode="numeric" aria-label="Quantity">',
      '        <button type="button" data-product-inc aria-label="Increase quantity">+</button>',
      "      </div>",
      '      <button type="button" class="btn btn--gold btn--lg" data-add-to-cart data-product-id="' + product.id + '" data-use-qty>' + I.bag + " Add to bag</button>",
      "    </div>",
      '    <div class="product-buy-secondary">',
      '      <a class="btn btn--outline btn--full" data-wa-product href="#" target="_blank" rel="noopener">' + I.whatsapp + " Order this jar on WhatsApp</a>",
      "    </div>",
      '    <ul class="product-assurances">',
      '      <li>' + I.truck + "<span><strong>Free cash on delivery across Pakistan.</strong> Pay the courier when your jar arrives.</span></li>",
      '      <li>' + I.checkCircle + '<span><a href="policies.html#guarantee">7-Day Purity Guarantee — Free Replacement</a> — free replacement jar in original condition.</span></li>',
      '      <li>' + I.checkCircle + '<span>Lab-tested for 99.9% purity — COA available on request. <a href="index.html#purity">How we check</a></span></li>',
      "    </ul>",
      '    <div class="product-accordion">',
      '      <details open><summary>What’s inside</summary><p>One ingredient: sun-dried, hand-filtered shilajit resin from Gilgit-Baltistan. Sealed in a compact jar that keeps the resin protected from light and moisture.</p></details>',
      '      <details><summary>How to use it</summary><p>Dissolve a rice-grain-sized piece (about 250–500 mg) in a glass of warm water, milk or tea and drink it once a day, ideally in the morning. Keep the jar tightly closed in a cool, dry place. Not for children, pregnant or nursing women — talk to your doctor first if you take medication.</p></details>',
      '      <details><summary>Supply &amp; value</summary><p>' + S.escapeHtml(product.lasts) + " at one small daily serving. That works out at " + S.escapeHtml(product.perGram) + " — " + (product.popular ? "our most popular size." : "choose this jar for " + (product.sizeValue === 10 ? "a gentle first try." : "the best value per gram.")) + "</p></details>",
      '      <details><summary>Shipping &amp; payment</summary><p>Free Cash on Delivery anywhere in Pakistan — pay cash when your parcel reaches your door. Prefer EasyPaisa? Send the amount to ' + S.CONFIG.easypaisa.number + " (" + S.CONFIG.easypaisa.title + ") and share the screenshot with us on WhatsApp. Every order is confirmed on WhatsApp before dispatch.</p></details>",
      "    </div>",
      "  </div>",
      "</div>"
    ].join("");

    /* Gallery */
    var mainImg = qs("[data-gallery-main]", root);
    qsa("[data-gallery-thumb]", root).forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        qsa("[data-gallery-thumb]", root).forEach(function (other) {
          other.classList.remove("is-active");
          other.setAttribute("aria-pressed", "false");
        });
        thumb.classList.add("is-active");
        thumb.setAttribute("aria-pressed", "true");
        if (!mainImg) return;
        mainImg.src = thumb.getAttribute("data-src");
        mainImg.alt = thumb.getAttribute("data-alt") || "";
        mainImg.classList.toggle("is-cover", thumb.getAttribute("data-cover") === "true");
      });
    });

    /* Quantity + WhatsApp link */
    var qtyInput = qs("[data-product-qty]", root);
    var decBtn = qs("[data-product-dec]", root);
    var incBtn = qs("[data-product-inc]", root);
    var waBtn = qs("[data-wa-product]", root);

    function readQty() {
      var val = parseInt(qtyInput ? qtyInput.value : "1", 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > S.CONFIG.maxQty) val = S.CONFIG.maxQty;
      return val;
    }

    function syncQty(raw) {
      var val = raw == null ? readQty() : raw;
      if (isNaN(val) || val < 1) val = 1;
      if (val > S.CONFIG.maxQty) val = S.CONFIG.maxQty;
      if (qtyInput) qtyInput.value = String(val);
      if (decBtn) decBtn.disabled = val <= 1;
      if (incBtn) incBtn.disabled = val >= S.CONFIG.maxQty;
      if (waBtn) waBtn.href = S.waLink(S.productMessage(product, val));
    }

    if (qtyInput) {
      qtyInput.addEventListener("input", function () { syncQty(parseInt(qtyInput.value, 10) || 1); });
      qtyInput.addEventListener("change", function () { syncQty(parseInt(qtyInput.value, 10)); });
      qtyInput.addEventListener("blur", function () { syncQty(parseInt(qtyInput.value, 10)); });
    }
    if (decBtn) {
      decBtn.addEventListener("click", function () {
        syncQty(readQty() - 1);
        if (qtyInput) qtyInput.focus();
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", function () {
        syncQty(readQty() + 1);
        if (qtyInput) qtyInput.focus();
      });
    }
    syncQty(1);

    /* Related jars */
    var related = document.getElementById("related");
    var relatedGrid = document.getElementById("related-grid");
    if (related && relatedGrid) {
      relatedGrid.innerHTML = S.PRODUCTS.filter(function (p) { return p.id !== product.id; }).map(cardHtml).join("");
      related.hidden = false;
    }
  }

  /* ---------- Order success ---------- */
  function initOrderSuccess() {
    var wrap = qs("[data-success-wrap]");
    if (!wrap) return;
    var missing = qs("[data-success-missing]");
    var id = S.getParam("id") || "";
    var order = id ? S.getOrder(id) : null;

    if (!order) {
      wrap.hidden = true;
      if (missing) missing.hidden = false;
      return;
    }

    wrap.hidden = false;
    if (missing) missing.hidden = true;

    var dateEl = qs("[data-success-date]", wrap);
    if (dateEl) dateEl.textContent = "Order placed · " + S.formatDate(order.createdAt);
    var idEl = qs("[data-success-id]", wrap);
    if (idEl) idEl.textContent = order.id;

    /* Progress steps */
    var steps = qsa("[data-success-steps] .success-step", wrap);
    if (steps.length >= 2) {
      steps[0].classList.add("is-done");
      steps[1].classList.add("is-current");
      var stepLabel = qs("strong", steps[1]);
      if (stepLabel && order.payment.method === "easypaisa") stepLabel.textContent = "Pay & send screenshot";
    }

    /* Items */
    var itemsEl = qs("[data-success-items]", wrap);
    if (itemsEl) {
      itemsEl.innerHTML = order.items.map(function (item) {
        return '<div class="success-item"><span>' + item.qty + " × " + S.escapeHtml(item.name) +
          "</span><strong>" + S.formatPKR(item.lineTotal) + "</strong></div>";
      }).join("");
    }
    var totalEl = qs("[data-success-total]", wrap);
    if (totalEl) totalEl.textContent = S.formatPKR(order.total);

    /* Delivery details */
    var deliveryEl = qs("[data-success-delivery]", wrap);
    if (deliveryEl) {
      var rows = [
        ["Name", order.customer.name],
        ["Phone", order.customer.phone],
        ["City", order.customer.city],
        ["Address", order.customer.address]
      ];
      if (order.customer.notes) rows.push(["Notes", order.customer.notes]);
      rows.push(["Payment", order.payment.label]);
      if (order.payment.method === "easypaisa") {
        rows.push(["EasyPaisa", S.CONFIG.easypaisa.number + " (" + S.CONFIG.easypaisa.title + ") — send the screenshot on WhatsApp."]);
      }
      rows.push(["Delivery", "Free — Cash on Delivery"]);
      deliveryEl.innerHTML = rows.map(function (row) {
        return "<div><dt>" + S.escapeHtml(row[0]) + "</dt><dd>" + S.escapeHtml(row[1]) + "</dd></div>";
      }).join("");
    }

    /* WhatsApp actions */
    var message = S.orderMessage(order);
    var link = S.waLink(message);
    var reopen = qs("[data-success-reopen]", wrap);
    if (reopen) reopen.href = link;

    var copyBtn = qs("[data-success-copy]", wrap);
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var ui = window.PahariUI || {};
        if (ui.copyText) ui.copyText(S.orderMessage(order), "Order message copied — paste it in WhatsApp");
      });
    }
  }

  /* ---------- Shop sorting ---------- */
  function initShop() {
    var grid = qs("[data-shop-grid]");
    var sort = qs("[data-shop-sort]");
    if (!grid || !sort) return;
    var cards = qsa("[data-product-card]", grid);
    sort.addEventListener("change", function () {
      var mode = sort.value;
      var sorted = cards.slice().sort(function (a, b) {
        var pa = Number(a.getAttribute("data-price"));
        var pb = Number(b.getAttribute("data-price"));
        var oa = Number(a.getAttribute("data-order"));
        var ob = Number(b.getAttribute("data-order"));
        if (mode === "price-asc") return pa - pb || oa - ob;
        if (mode === "price-desc") return pb - pa || oa - ob;
        return oa - ob;
      });
      sorted.forEach(function (card) { grid.appendChild(card); });
    });
  }

  function init() {
    initShop();
    initProductPage();
    initOrderSuccess();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
