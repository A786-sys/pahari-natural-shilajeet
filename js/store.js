/* ==========================================================================
   Pahari Natural Shilajeet — Store data & helpers
   Single source of truth for products, pricing, cart, orders and WhatsApp.
   Works as a plain global (window.PahariStore) — no modules, no build step.
   ========================================================================== */
(function (global) {
  "use strict";

  var CONFIG = {
    brand: "Pahari Natural Shilajeet",
    tagline: "Pure Himalayan shilajit resin",
    whatsapp: {
      number: "923172747757",
      display: "+92 317 2747757"
    },
    phone: {
      display: "0317 2747757",
      tel: "+923172747757"
    },
    easypaisa: {
      number: "0341 0105923",
      numberRaw: "03410105923",
      title: "Anwar Ali"
    },
    storage: {
      cart: "pahari_cart_v1",
      orders: "pahari_orders_v1"
    },
    maxQty: 10,
    freeDelivery: true
  };

  var PRODUCTS = [
    {
      id: "shilajeet-10g",
      size: "10 g",
      sizeValue: 10,
      name: "10 g Resin Jar",
      pack: "Starter jar",
      badge: null,
      price: 1499,
      perGram: "≈ Rs 150 / g",
      lasts: "Lasts approx. 20–25 days",
      order: 1,
      popular: false,
      image: "assets/images/product-10g.webp",
      imageAlt: "10 g carton of Pahari Natural Shilajeet resin, labelled PKR 1,499",
      short:
        "A gentle introduction to daily shilajit — pure, sun-dried resin in a compact box.",
      description:
        "A considered first jar for anyone new to shilajit. Pure, sun-dried resin from Gilgit-Baltistan, sealed in a compact jar and posted free to your door with cash on delivery.",
      points: [
        "Single-origin Gilgit-Baltistan shilajit resin",
        "Sun-dried and hand-filtered — nothing added",
        "Compact, resealable jar that travels well",
        "Free cash on delivery anywhere in Pakistan"
      ],
      meta: ["20–25 day supply", "Free Cash on Delivery across Pakistan", "7-Day Purity Guarantee — Free Replacement"],
      gallery: [
        { src: "assets/images/product-10g.webp", alt: "10 g carton of Pahari Natural Shilajeet resin", label: "10 g pack" },
        { src: "assets/images/resin-rock.webp", alt: "Close-up of dark, glossy pure shilajit resin", label: "The resin", cover: true },
        { src: "assets/images/ritual-pour.webp", alt: "A golden spoon pouring shilajit resin into warm water", label: "In ritual", cover: true }
      ]
    },
    {
      id: "shilajeet-20g",
      size: "20 g",
      sizeValue: 20,
      name: "20 g Resin Jar",
      pack: "Most popular",
      badge: "Most popular",
      price: 2499,
      perGram: "≈ Rs 125 / g",
      lasts: "Lasts approx. 45–50 days",
      order: 2,
      popular: true,
      image: "assets/images/product-20g.webp",
      imageAlt: "20 g amber-glass jar of Pahari Natural Shilajeet resin with a gold lid, labelled PKR 2,499",
      short:
        "Our most popular jar — a six-week supply of pure, sun-dried resin for a steady daily ritual.",
      description:
        "The everyday jar. Around six weeks of pure, sun-dried shilajit resin at one small daily serving — the size most of our customers reorder, sealed in an amber-glass jar with a gold lid.",
      points: [
        "Our most-ordered size — best balance of value and supply",
        "Around 45–50 days at one rice-grain serving a day",
        "Sun-dried, hand-filtered, lab-tested for 99.9% purity",
        "Free cash on delivery — pay cash when your parcel arrives"
      ],
      meta: ["45–50 day supply", "Free Cash on Delivery across Pakistan", "7-Day Purity Guarantee — Free Replacement"],
      gallery: [
        { src: "assets/images/product-20g.webp", alt: "20 g amber-glass jar of Pahari Natural Shilajeet resin with a gold lid", label: "20 g jar" },
        { src: "assets/images/resin-rock.webp", alt: "Close-up of dark, glossy pure shilajit resin", label: "The resin", cover: true },
        { src: "assets/images/ritual-pour.webp", alt: "A golden spoon pouring shilajit resin into warm water", label: "In ritual", cover: true }
      ]
    },
    {
      id: "shilajeet-50g",
      size: "50 g",
      sizeValue: 50,
      name: "50 g Resin Jar",
      pack: "Family pack",
      badge: "Family pack",
      price: 5999,
      perGram: "≈ Rs 120 / g",
      lasts: "Lasts 3+ months",
      order: 3,
      popular: false,
      image: "assets/images/product-50g.webp",
      imageAlt: "50 g amber-glass jar of Pahari Natural Shilajeet resin with a gold lid, labelled PKR 5,999",
      short:
        "The long-term jar — three months or more of pure resin at our lowest price per gram.",
      description:
        "The family pack. Three months or more of pure, sun-dried shilajit resin — the lowest price per gram in our range, in a generous amber-glass jar with a gold lid.",
      points: [
        "Our lowest price per gram — best for long-term use",
        "Lasts three months or more at one small daily serving",
        "Sun-dried, hand-filtered, lab-tested for 99.9% purity",
        "Free cash on delivery across Pakistan"
      ],
      meta: ["3+ month supply", "Free Cash on Delivery across Pakistan", "7-Day Purity Guarantee — Free Replacement"],
      gallery: [
        { src: "assets/images/product-50g.webp", alt: "50 g amber-glass jar of Pahari Natural Shilajeet resin with a gold lid", label: "50 g jar" },
        { src: "assets/images/resin-rock.webp", alt: "Close-up of dark, glossy pure shilajit resin", label: "The resin", cover: true },
        { src: "assets/images/ritual-pour.webp", alt: "A golden spoon pouring shilajit resin into warm water", label: "In ritual", cover: true }
      ]
    }
  ];

  /* Icons (24px grid, stroke = currentColor) */
  var ICONS = {
    bag:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.2 8.4h11.6l1 11.1a1.4 1.4 0 0 1-1.4 1.5H6.6a1.4 1.4 0 0 1-1.4-1.5l1-11.1Z"/><path d="M9 8.4V7a3 3 0 0 1 6 0v1.4"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.6 4.5L19 7.2"/></svg>',
    checkCircle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.2 9.6"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 7h15M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7M7 7l.8 11.3c.1 1 .9 1.7 1.9 1.7h4.6c1 0 1.8-.7 1.9-1.7L17 7M10.3 11v5M13.7 11v5"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.3 4.3"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.8 6.5h10.4v9.8H2.8zM13.2 9.8h3.6l3.4 3.3v3.2h-7z"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17" cy="17.6" r="1.9"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35ZM12.05 21.3h-.01a9.2 9.2 0 0 1-4.7-1.29l-.33-.2-3.49.92.93-3.4-.22-.35a9.26 9.26 0 0 1-1.42-4.94c0-5.12 4.17-9.29 9.3-9.29 2.48 0 4.81.97 6.57 2.72a9.23 9.23 0 0 1 2.72 6.58c0 5.12-4.17 9.28-9.3 9.28Zm7.9-17.19A11.15 11.15 0 0 0 12.05 0.9C5.85.9.8 5.95.8 12.15c0 1.99.52 3.92 1.5 5.63L.68 23.1l5.45-1.43a11.2 11.2 0 0 0 5.9 1.66h.01c6.2 0 11.25-5.05 11.25-11.25 0-3-1.17-5.83-3.3-7.96Z"/></svg>',
    truck2:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2.8 6.5h10.4v9.8H2.8zM13.2 9.8h3.6l3.4 3.3v3.2h-7z"/><circle cx="7" cy="17.6" r="1.9"/><circle cx="17" cy="17.6" r="1.9"/></svg>'
  };

  var memoryStore = {};

  function readJSON(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) {
      return memoryStore[key] != null ? memoryStore[key] : fallback;
    }
  }

  function writeJSON(key, value) {
    memoryStore[key] = value;
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* storage may be unavailable (private mode) — memory fallback keeps the session working */
    }
  }

  function emit(name, detail) {
    try {
      global.document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
    } catch (err) {
      /* very old browsers: no-op */
    }
  }

  /* ---------- Products ---------- */
  function getProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function formatPKR(amount) {
    var rounded = Math.round(Number(amount) || 0);
    return "Rs " + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /* ---------- Cart ---------- */
  function sanitizeQty(qty) {
    var n = parseInt(qty, 10);
    if (isNaN(n)) n = 1;
    return Math.min(CONFIG.maxQty, Math.max(1, n));
  }

  function getCart() {
    var raw = readJSON(CONFIG.storage.cart, []);
    if (!Array.isArray(raw)) return [];
    var clean = [];
    raw.forEach(function (entry) {
      if (!entry || !getProduct(entry.id)) return;
      var qty = sanitizeQty(entry.qty);
      var existing = clean.filter(function (c) { return c.id === entry.id; })[0];
      if (existing) existing.qty = sanitizeQty(existing.qty + qty);
      else clean.push({ id: entry.id, qty: qty });
    });
    return clean;
  }

  function saveCart(cart) {
    var clean = (cart || []).filter(function (entry) {
      return entry && getProduct(entry.id) && entry.qty > 0;
    }).map(function (entry) {
      return { id: entry.id, qty: sanitizeQty(entry.qty) };
    });
    writeJSON(CONFIG.storage.cart, clean);
    emit("pahari:cart", { cart: clean });
    return clean;
  }

  function addToCart(id, qty) {
    if (!getProduct(id)) return getCart();
    var add = sanitizeQty(qty || 1);
    var cart = getCart();
    var found = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) { found = cart[i]; break; }
    }
    if (found) found.qty = sanitizeQty(found.qty + add);
    else cart.push({ id: id, qty: add });
    return saveCart(cart);
  }

  function setQty(id, qty) {
    var cart = getCart();
    var next = [];
    cart.forEach(function (entry) {
      if (entry.id === id) {
        if (Number(qty) > 0) next.push({ id: id, qty: sanitizeQty(qty) });
      } else {
        next.push(entry);
      }
    });
    return saveCart(next);
  }

  function removeFromCart(id) {
    return saveCart(getCart().filter(function (entry) { return entry.id !== id; }));
  }

  function clearCart() {
    return saveCart([]);
  }

  function getCartLines(cart) {
    return (cart || getCart()).map(function (entry) {
      var product = getProduct(entry.id);
      return {
        id: entry.id,
        product: product,
        qty: entry.qty,
        lineTotal: product.price * entry.qty
      };
    }).filter(function (line) { return !!line.product; });
  }

  function cartCount(cart) {
    return getCart().reduce(function (sum, entry) { return sum + entry.qty; }, 0);
  }

  function cartSubtotal(cart) {
    return getCartLines(cart).reduce(function (sum, line) { return sum + line.lineTotal; }, 0);
  }

  /* ---------- Orders ---------- */
  function getOrders() {
    var raw = readJSON(CONFIG.storage.orders, []);
    return Array.isArray(raw) ? raw : [];
  }

  function getOrder(id) {
    var orders = getOrders();
    for (var i = 0; i < orders.length; i++) {
      if (orders[i].id === id) return orders[i];
    }
    return null;
  }

  function makeOrderId(date) {
    var d = date || new Date();
    var yy = String(d.getFullYear()).slice(-2);
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var tail = "";
    for (var i = 0; i < 4; i++) {
      tail += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    var id = "PN-" + yy + mm + dd + "-" + tail;
    return getOrder(id) ? makeOrderId(d) : id;
  }

  function saveOrder(order) {
    var orders = getOrders();
    orders.unshift(order);
    writeJSON(CONFIG.storage.orders, orders.slice(0, 25));
    emit("pahari:order", { order: order });
    return order;
  }

  function createOrder(input) {
    var lines = getCartLines(input.cart);
    var subtotal = lines.reduce(function (sum, line) { return sum + line.lineTotal; }, 0);
    var paymentMethod = input.payment && input.payment.method === "easypaisa" ? "easypaisa" : "cod";
    var order = {
      id: makeOrderId(),
      createdAt: new Date().toISOString(),
      items: lines.map(function (line) {
        return {
          id: line.id,
          name: line.product.name,
          size: line.product.size,
          price: line.product.price,
          qty: line.qty,
          lineTotal: line.lineTotal
        };
      }),
      subtotal: subtotal,
      delivery: 0,
      total: subtotal,
      customer: {
        name: String((input.customer && input.customer.name) || "").trim(),
        phone: String((input.customer && input.customer.phone) || "").trim(),
        city: String((input.customer && input.customer.city) || "").trim(),
        address: String((input.customer && input.customer.address) || "").trim(),
        notes: String((input.customer && input.customer.notes) || "").trim()
      },
      payment: {
        method: paymentMethod,
        label: paymentMethod === "easypaisa" ? "EasyPaisa transfer (screenshot sent on WhatsApp)" : "Cash on Delivery (COD)"
      },
      status: "awaiting_confirmation"
    };
    return saveOrder(order);
  }

  /* ---------- WhatsApp messages ---------- */
  var WA_BASE = "https://wa.me/" + CONFIG.whatsapp.number + "?text=";

  function waLink(message) {
    return WA_BASE + encodeURIComponent(message);
  }

  function directMessage() {
    return "Assalam-o-Alaikum! I want to order Pahari Natural Shilajeet (pure Gilgit-Baltistan & Himalayan shilajit resin). Please share details.";
  }

  function productMessage(product, qty) {
    var q = sanitizeQty(qty || 1);
    return [
      "Assalam-o-Alaikum! I want to order Pahari Natural Shilajeet.",
      "Package: " + product.name + " (" + product.size + ") — " + formatPKR(product.price),
      "Quantity: " + q,
      "Total: " + formatPKR(product.price * q),
      "Please confirm availability and free Cash on Delivery."
    ].join("\n");
  }

  function cartMessage(lines, subtotal) {
    var items = (lines || getCartLines()).map(function (line) {
      return line.qty + " × " + line.product.name + " (" + line.product.size + ") — " + formatPKR(line.lineTotal);
    });
    return [
      "Assalam-o-Alaikum! I would like to order from Pahari Natural Shilajeet:",
      items.join("\n"),
      "Total: " + formatPKR(subtotal),
      "Please confirm availability and free Cash on Delivery."
    ].join("\n");
  }

  function labReportMessage() {
    return "Assalam-o-Alaikum! Could you please share the lab certificate of analysis (COA) for the current batch of Pahari Natural Shilajeet before I order?";
  }

  function orderMessage(order) {
    var sep = "--------------------------------";
    var lines = [
      "Assalam-o-Alaikum! New order — Pahari Natural Shilajeet",
      "Order ID: " + order.id,
      sep,
      "Name: " + order.customer.name,
      "Phone: " + order.customer.phone,
      "City: " + order.customer.city,
      "Address: " + order.customer.address
    ];
    if (order.customer.notes) lines.push("Notes: " + order.customer.notes);
    lines.push(sep);
    order.items.forEach(function (item) {
      lines.push(item.qty + " × " + item.name + " (" + item.size + ") — " + formatPKR(item.lineTotal));
    });
    lines.push(sep);
    lines.push("Payment: " + order.payment.label);
    if (order.payment.method === "easypaisa") {
      lines.push("EasyPaisa: " + CONFIG.easypaisa.number + " (" + CONFIG.easypaisa.title + ") — screenshot to follow here.");
    }
    lines.push("Delivery: Free across Pakistan");
    lines.push("Total: " + formatPKR(order.total));
    lines.push("Please confirm my order.");
    return lines.join("\n");
  }

  /* ---------- Small utilities ---------- */
  function getParam(name) {
    try {
      return new URLSearchParams(global.location.search).get(name);
    } catch (err) {
      return null;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    } catch (err) {
      return "";
    }
  }

  global.PahariStore = {
    CONFIG: CONFIG,
    PRODUCTS: PRODUCTS,
    ICONS: ICONS,
    getProduct: getProduct,
    formatPKR: formatPKR,
    getCart: getCart,
    addToCart: addToCart,
    setQty: setQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartLines: getCartLines,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    getOrders: getOrders,
    getOrder: getOrder,
    createOrder: createOrder,
    sanitizeQty: sanitizeQty,
    waLink: waLink,
    directMessage: directMessage,
    productMessage: productMessage,
    cartMessage: cartMessage,
    labReportMessage: labReportMessage,
    orderMessage: orderMessage,
    getParam: getParam,
    escapeHtml: escapeHtml,
    formatDate: formatDate
  };
})(window);
