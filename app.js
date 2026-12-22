(function () {
  "use strict";
  var S = window.STORE, PRODUCTS = window.PRODUCTS, CATS = window.CATEGORIES;
  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) {
    var v = Number(n), t = Number.isInteger(v) ? v.toLocaleString("en-US") : v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return S.currency + (S.currency.length > 1 ? " " : "") + t;
  };

  /* ---------- product photos: responsive WebP, blurred preview while loading ---------- */
  // each photo is [base path, average colour, blurred preview or "", width1, width2, ...]
  var SIZES = { card: "(max-width:700px) 66vw, (max-width:1100px) 30vw, 280px", mini: "160px", box: "150px", thumb: "80px", cart: "72px", main: "(max-width:700px) 92vw, 520px" };
  function imgs(p) { return p.images || []; }
  function imgAt(p, i) { var l = imgs(p); return l[i || 0] || l[0]; }
  function imgSrc(im, w) { return im[0] + "-" + w + ".webp"; }
  function imgWidths(im) { return im.slice(3); }
  function tile(p, i, kind, eager, first) {
    var im = imgAt(p, i); if (!im) return "";
    var ws = imgWidths(im), want = { card: 480, mini: 240, box: 240, thumb: 240, cart: 240, main: 800 }[kind || "card"];
    var def = ws.filter(function (w) { return w >= want; })[0] || ws[ws.length - 1];
    return '<img class="pimg" src="' + esc(imgSrc(im, def)) + '" srcset="' + ws.map(function (w) { return esc(imgSrc(im, w)) + " " + w + "w"; }).join(", ") + '" sizes="' + SIZES[kind || "card"] + '" alt="' + esc(p.name) + '"' +
      (eager ? ' loading="eager"' + (first ? ' fetchpriority="high"' : "") : ' loading="lazy"') + ' decoding="async">';
  }
  // box background while the photo loads: a blurred preview of the same photo (or its average colour)
  function tileBg(p, i) {
    var im = imgAt(p, i); if (!im) return "background:#EEEDE8";
    return "background:" + im[1] + (im[2] ? " url(" + im[2] + ") center/cover no-repeat" : "");
  }
  function settle(root) { Array.prototype.forEach.call((root || document).querySelectorAll("img.pimg:not(.ld)"), function (i) { if (i.complete && i.naturalWidth > 0) i.classList.add("ld"); }); }
  document.addEventListener("load", function (e) { var t = e.target; if (t && t.classList && t.classList.contains("pimg")) t.classList.add("ld"); }, true);
  // a photo that fails to load is tried once more, then hidden (no broken-image icon, no placeholder icon)
  document.addEventListener("error", function (e) {
    var t = e.target; if (!(t && t.classList && t.classList.contains("pimg"))) return;
    if (!t.dataset.retry) { t.dataset.retry = "1"; var u = t.currentSrc || t.src; setTimeout(function () { t.removeAttribute("srcset"); t.src = u + (u.indexOf("?") > -1 ? "&" : "?") + "r=1"; }, 1500); } else t.classList.add("bad");
  }, true);
  // Prices stay in the product data but are NOT shown unless STORE.showPrices is true.
  var showPrices = S.showPrices === true;
  var isPriced = function (p) { return showPrices && p.price != null && !p.askPrice; };
  var priceText = function (p) { return isPriced(p) ? money(p.price) : "Price on WhatsApp"; };
  var waNum = function () { return String(S.whatsapp || "").replace(/\D/g, ""); };
  function waLink(text) { var n = waNum(); return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(text) : "#"; }
  // every product has its own link: the page address + #product-name
  function productUrl(p) { return String(S.siteUrl || location.href.split("#")[0]).replace(/#.*$/, "") + "#" + (p.slug || p.id); }
  function variantOf(p, sel) { return p.variants && p.variants.length ? (sel || "Not selected yet") : "Default"; }
  function enquiryText(p, kind, variant) {
    var L = [kind === "order" ? "Hello, I would like to order this product:" : "Hello, I would like to know the price of this product:", "",
      "Product: " + p.name, "Link: " + productUrl(p), "Variant: " + variantOf(p, variant)];
    if (kind === "order") L.push("Quantity: 1");
    L.push("", kind === "order" ? "Please confirm the price and the shipping cost to my country. My country is: " : "Please send me the price and the shipping cost to my country. My country is: ");
    return L.join("\n");
  }
  var WA_ICON = '<svg class="wai" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path fill="currentColor" transform="translate(6.3 6.3) scale(.5)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';
  function ctaHtml(p, variant) {
    return '<div class="cta">' +
      '<a class="wa wa-order" href="' + waLink(enquiryText(p, "order", variant)) + '" data-wa="order" data-pid="' + p.id + '" target="_blank" rel="noopener">' + WA_ICON + "<span>Order on WhatsApp</span></a></div>";
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- cart state (no prices anywhere in the cart) ---------- */
  var cart = {};   // key "id" or "id~variant" -> quantity
  try { cart = JSON.parse(localStorage.getItem("kc_cart") || "{}"); } catch (e) { cart = {}; }
  function keyId(k) { return +String(k).split("~")[0]; }
  function keyVar(k) { return String(k).split("~").slice(1).join("~"); }
  Object.keys(cart).forEach(function (k) { if (!find(keyId(k)) || !(cart[k] > 0)) delete cart[k]; });
  function save() { try { localStorage.setItem("kc_cart", JSON.stringify(cart)); } catch (e) {} }
  function find(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function count() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }

  function updateBadge() { $("cartCount").textContent = count(); }
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }
  function add(id, variant) {
    var k = id + (variant ? "~" + variant : "");
    cart[k] = (cart[k] || 0) + 1; save(); updateBadge();
    var b = $("openCart"); b.classList.remove("wink"); void b.offsetWidth; b.classList.add("wink");
    toast("Added: " + find(id).name);
    if (isOpen()) renderCart();
  }

  /* ---------- catalog ---------- */
  var state = { cat: "All", q: "" };
  function catMatch(p) {
    if (state.cat === "All") return true;
    return p.category === state.cat;
  }
  function renderChips() {
    var list = ["All"].concat(CATS);
    $("catSel").value = state.cat;
    $("chips").innerHTML = list.map(function (c) {
      return '<button class="chip" aria-pressed="' + (c === state.cat) + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
  }
  function renderGrid() {
    var q = state.q.trim().toLowerCase();
    var items = PRODUCTS.filter(function (p) {
      return catMatch(p) &&
        (!q || (p.name + " " + p.category + " " + (p.desc || "") + " " + (p.keywords || []).join(" ")).toLowerCase().indexOf(q) > -1);
    });
    $("empty").hidden = items.length > 0;
    $("shopTitle").textContent = state.cat === "All" ? "All products" : state.cat;
    $("shopCount").textContent = items.length + (items.length === 1 ? " product" : " products");
    $("grid").innerHTML = items.map(function (p, idx) {
      return '<article class="card">' +
        '<button class="thumb" style="' + tileBg(p) + '" data-view="' + p.id + '" aria-label="View ' + esc(p.name) + '">' + tile(p, 0, "card", idx < 4, idx === 0) + "</button>" +
        '<div class="info"><span class="cat">' + esc(p.category) + "</span><h3>" + esc(p.name) + "</h3>" +
        '<div class="price ask"><span>' + priceText(p) + "</span></div>" + ctaHtml(p, "") +
        '<button class="addcart" data-add="' + p.id + '">Add to cart</button></div></article>';
    }).join("");
  }

  /* ---------- product dialog ---------- */
  var dlg = $("productDlg");
  var gal = { pid: 0, i: 0, n: 0 };
  function galleryHtml(p, n) {
    var list = imgs(p);
    gal = { pid: p.id, i: n, n: list.length };
    var thumbs = list.length > 1 ? '<div class="thumbs">' + list.map(function (x, k) {
      return '<button class="tn" data-gal="' + k + '" style="' + tileBg(p, k) + '" aria-label="Photo ' + (k + 1) + '" aria-pressed="' + (k === n) + '">' + tile(p, k, "thumb", true) + "</button>";
    }).join("") + "</div>" : "";
    var nav = list.length > 1 ? '<button class="gnav prev" data-gstep="-1" aria-label="Previous photo">&#8249;</button><button class="gnav next" data-gstep="1" aria-label="Next photo">&#8250;</button><span class="gcount" id="gcount">' + (n + 1) + " / " + list.length + "</span>" : "";
    return '<div class="gal"><div class="thumb big zoomable" id="galMain" style="' + tileBg(p, n) + '"><span class="gimg" id="gimg">' + tile(p, n, "main", true, true) + "</span>" + nav + (list.length ? '<span class="zhint">Click photo to zoom</span>' : "") + "</div>" + thumbs + "</div>";
  }
  function setGal(k) {
    if (!gal.n) return;
    gal.i = (k + gal.n) % gal.n;
    var p = find(gal.pid), m = $("galMain");
    m.classList.remove("zoomed");
    m.style.cssText = tileBg(p, gal.i);
    $("gimg").innerHTML = tile(p, gal.i, "main", true);
    if ($("gcount")) $("gcount").textContent = (gal.i + 1) + " / " + gal.n;
    Array.prototype.forEach.call(document.querySelectorAll(".tn"), function (b, x) { b.setAttribute("aria-pressed", String(x === gal.i)); });
  }
  function zoomAt(e) {
    var m = $("galMain"); if (!m) return;
    var r = m.getBoundingClientRect();
    m.style.setProperty("--zx", ((e.clientX - r.left) / r.width * 100) + "%");
    m.style.setProperty("--zy", ((e.clientY - r.top) / r.height * 100) + "%");
  }
  $("pBody").addEventListener("click", function (e) {
    var m = e.target.closest(".zoomable");
    if (!m || e.target.closest(".gnav") || !m.querySelector("img")) return;
    zoomAt(e); m.classList.toggle("zoomed");
    var zi = m.querySelector("img"); if (zi) zi.sizes = m.classList.contains("zoomed") ? "1000px" : SIZES.main;   // zoomed: ask for the sharpest file
  });
  $("pBody").addEventListener("pointermove", function (e) { var m = e.target.closest(".zoomable"); if (m && m.classList.contains("zoomed")) zoomAt(e); });
  document.addEventListener("keydown", function (e) {
    if (!dlg.open || !gal.n) return;
    if (e.key === "ArrowRight") setGal(gal.i + 1); else if (e.key === "ArrowLeft") setGal(gal.i - 1);
  });
  function aboutHtml(p) {
    if (!p.about || !p.about.length) return "";
    return '<section class="about"><h4>About this item</h4><ul>' + p.about.map(function (b) { return "<li><strong>" + esc(b[0]) + ":</strong> " + esc(b[1]) + "</li>"; }).join("") + "</ul></section>";
  }
  function specsHtml(p) {
    if (!p.specs || !p.specs.length) return "";
    return '<section class="specs"><h4>Specifications</h4><table><tbody>' + p.specs.map(function (x) { return '<tr><th scope="row">' + esc(x[0]) + "</th><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table></section>";
  }
  // search-engine title, description and keywords change with the product that is open
  function metaTag(name) { var m = document.querySelector('meta[name="' + name + '"]'); if (!m) { m = document.createElement("meta"); m.name = name; document.head.appendChild(m); } return m; }
  var seoHome = { title: document.title, desc: metaTag("description").content, kw: metaTag("keywords").content };
  function setSeo(p) { document.title = p.seoTitle || p.name; metaTag("description").content = p.seoDesc || p.desc || seoHome.desc; metaTag("keywords").content = (p.seoKeywords && p.seoKeywords.length ? p.seoKeywords : p.keywords || []).join(", "); }
  function resetSeo() { document.title = seoHome.title; metaTag("description").content = seoHome.desc; metaTag("keywords").content = seoHome.kw; }
  function setHash(slug) { try { if (location.hash.slice(1) !== slug) location.hash = slug; } catch (e) {} }
  function clearHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (!h || !PRODUCTS.some(function (p) { return p.slug === h; })) return;
    try { history.replaceState(null, "", location.href.split("#")[0]); } catch (e) { try { location.hash = ""; } catch (e2) {} }
  }
  function view(id, fromHash) {
    var p = find(id);
    var vhtml = p.variants && p.variants.length ? '<label class="vlabel">Variant<select id="vsel" data-pid="' + p.id + '"><option value="">Choose a variant</option>' +
      p.variants.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("") + "</select></label>" : "";
    $("pBody").innerHTML = galleryHtml(p, 0) +
      '<div class="p-text"><span class="note">' + esc(p.category) + '</span><h3 id="pTitle">' + esc(p.name) + "</h3>" +
      '<div class="price ask"><span>' + priceText(p) + "</span></div>" + vhtml +
      '<p class="p-desc">' + esc(p.desc || "") + "</p>" +
      '<div class="p-cta">' + ctaHtml(p, "") + '</div><button class="addcart" data-add="' + p.id + '" data-closedlg>Add to cart</button>' +
      aboutHtml(p) + specsHtml(p) +
      '<p class="note pnote">Payment: ' + esc(S.payments) + "</p></div>";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    dlg.scrollTop = 0; setSeo(p); dlg.appendChild(fab); updateFab(); setCtaVar(); queueAvoid();
    if (!fromHash) setHash(p.slug);
  }
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); clearHash(); resetSeo(); returnFab(); }
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.hasAttribute("data-close")) closeDlg(); });
  dlg.addEventListener("close", function () { if (!dlg.open) { clearHash(); resetSeo(); returnFab(); } });
  // a link like ...#sink-strainer opens that product
  function openFromHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    var p = PRODUCTS.filter(function (x) { return x.slug === h; })[0];
    if (p) { if (!(dlg.open && gal.pid === p.id)) view(p.id, true); }
    else if (dlg.open && !h) closeDlg();
  }
  window.addEventListener("hashchange", openFromHash);
  // choosing a variant updates both WhatsApp messages
  document.addEventListener("change", function (e) {
    if (e.target.id !== "vsel") return;
    var p = find(+e.target.dataset.pid), v = e.target.value;
    Array.prototype.forEach.call(document.querySelectorAll("#pBody [data-wa]"), function (a) { a.href = waLink(enquiryText(p, a.dataset.wa, v)); });
    updateFab();
  });

  /* ---------- drawer: cart -> checkout -> send ---------- */
  var drawer = $("drawer"), scrim = $("scrim"), step = "cart";
  function isOpen() { return drawer.classList.contains("open"); }
  function openCart(s) { step = s || "cart"; renderCart(); document.body.classList.add("cart-open"); drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; }
  function closeCart() { document.body.classList.remove("cart-open"); queueAvoid(); drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; }

  function renderCart() {
    var keys = Object.keys(cart), body = $("cartBody");
    if (!keys.length) {
      $("drawerTitle").textContent = "Your cart";
      body.innerHTML = '<div class="cart-empty"><img src="assets/logo-280.webp" alt=""><p>Your cart is empty.</p><button class="btn yellow" data-closecart>Browse products</button></div>';
      return;
    }
    var sum = '<div class="sum"><div><span>Items</span><span>' + count() + '</span></div><p class="note">The price and the shipping cost are confirmed on WhatsApp after you send your order.</p></div>';
    if (step === "cart") {
      $("drawerTitle").textContent = "Your cart";
      body.innerHTML = keys.map(function (k) {
        var p = find(keyId(k)), v = keyVar(k);
        return '<div class="line"><div class="thumb" style="' + tileBg(p) + '">' + tile(p, 0, "cart", true) + "</div><div><h4>" + esc(p.name) + "</h4>" + (v ? '<div class="sub">Variant: ' + esc(v) + "</div>" : "") +
          '<div class="qty"><button data-dec="' + esc(k) + '" aria-label="Decrease quantity">&minus;</button><span>' + cart[k] + '</span><button data-inc="' + esc(k) + '" aria-label="Increase quantity">+</button></div></div>' +
          '<div><button class="rm" data-rm="' + esc(k) + '">Remove</button></div></div>';
      }).join("") + sum + '<button class="btn yellow block" data-checkout>Checkout</button>';
    } else if (step === "checkout") {
      $("drawerTitle").textContent = "Shipping details";
      var d = {}; try { d = JSON.parse(localStorage.getItem("kc_cust") || "{}"); } catch (e) {}
      body.innerHTML = '<form class="form" id="coForm" novalidate>' +
        '<label>Full name<input name="name" autocomplete="name" required value="' + esc(d.name || "") + '"><span class="err" data-e="name"></span></label>' +
        '<label>Phone number with country code<input name="phone" type="tel" autocomplete="tel" required value="' + esc(d.phone || "") + '"><span class="err" data-e="phone"></span></label>' +
        '<label>Country<input name="country" autocomplete="country-name" required value="' + esc(d.country || "") + '"><span class="err" data-e="country"></span></label>' +
        '<label>City<input name="city" autocomplete="address-level2" required value="' + esc(d.city || "") + '"><span class="err" data-e="city"></span></label>' +
        '<label>ZIP or postal code<input name="postcode" autocomplete="postal-code" required value="' + esc(d.postcode || "") + '"><span class="err" data-e="postcode"></span></label>' +
        '<label>Full address<textarea name="address" rows="3" autocomplete="street-address" required>' + esc(d.address || "") + '</textarea><span class="err" data-e="address"></span></label>' +
        '<label>Note for us (optional)<input name="note" value=""></label>' + sum +
        '<p class="note">You pay by Visa or Mastercard. Your order opens in WhatsApp. After you send it, we reply with the price, the shipping cost and a secure payment link.</p>' +
        '<button class="btn yellow block" type="submit">Send order on WhatsApp</button>' +
        '<button class="btn ghost block" type="button" data-back>Back to cart</button></form>';
    }
  }

  function orderText(c) {
    var lines = Object.keys(cart).map(function (k) {
      var p = find(keyId(k)), v = keyVar(k);
      return "- " + p.name + " x " + cart[k] + "\n  Variant: " + variantOf(p, v) + "\n  Link: " + productUrl(p);
    });
    return ["New order request from " + S.name, "", lines.join("\n"), "",
      "Please send me the price and the shipping cost to " + c.country + ".", "Payment: Visa or Mastercard, with a payment link after you confirm the price", "",
      "Name: " + c.name, "Phone: " + c.phone, "Country: " + c.country, "City: " + c.city, "ZIP: " + c.postcode, "Address: " + c.address, c.note ? "Note: " + c.note : ""].join("\n").trim();
  }

  function submitOrder(form) {
    var c = {}, bad = false;
    ["name", "phone", "country", "city", "postcode", "address", "note"].forEach(function (k) { c[k] = form.elements[k].value.trim(); });
    var msgs = { name: "Enter your name.", phone: "Enter a phone number we can call.", country: "Enter your country.", city: "Enter your city.", postcode: "Enter your ZIP or postal code.", address: "Enter your full address." };
    Object.keys(msgs).forEach(function (k) {
      var ok = c[k] && (k !== "phone" || c[k].replace(/\D/g, "").length >= 10);
      form.querySelector('[data-e="' + k + '"]').textContent = ok ? "" : (k === "phone" && c[k] ? "Enter a valid phone number with at least 10 digits." : msgs[k]);
      if (!ok) bad = true;
    });
    if (bad) { form.querySelector('.err:not(:empty)').previousElementSibling.focus(); return; }
    try { localStorage.setItem("kc_cust", JSON.stringify({ name: c.name, phone: c.phone, country: c.country, city: c.city, postcode: c.postcode, address: c.address })); } catch (e) {}
    var text = orderText(c), num = String(S.whatsapp || "").replace(/\D/g, "");
    step = "done";
    showDone(!!num, text, num ? "https://wa.me/" + num + "?text=" + encodeURIComponent(text) : "");
  }
  function payBlock() {
    var opts = (S.payOptions || []).filter(function (o) { return o.details; });
    if (!opts.length) return '<p class="note">We reply on WhatsApp with a secure payment link.</p>';
    return '<div class="box"><strong>How to pay</strong>\n' + opts.map(function (o) { return esc(o.name) + ": " + esc(o.details); }).join("\n") + '\n\nAfter you pay, send the screenshot on WhatsApp.</div>';
  }
  function showDone(sent, text, link) {
    $("drawerTitle").textContent = sent ? "Order ready" : "Copy your order";
    $("cartBody").innerHTML = sent
      ? '<p>Your order is ready. Open WhatsApp and <strong>press send</strong> to place it. We reply with the price, the shipping cost and a secure payment link. After you pay, we ship your order.</p><a class="btn yellow block" data-sent href="' + link + '" target="_blank" rel="noopener">Open WhatsApp and send order</a>' + (S.paymentLink ? '<a class="btn ghost block" href="' + esc(S.paymentLink) + '" target="_blank" rel="noopener">Pay online</a>' : '') + '<button class="btn ghost block" data-back>Back to cart</button>'
      : '<p><strong>The store owner has not added a WhatsApp number yet.</strong> Copy your order below and send it to the store directly.</p><div class="box" id="orderBox"></div><button class="btn yellow block" data-copy>Copy order</button><button class="btn ghost block" data-back>Back</button>';
    if (!sent) $("orderBox").textContent = text;
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a"); if (!t) return;
    var d = t.dataset;
    if (d.slide) { goSlide(cur + +d.slide); return; }
    if (d.slideTo) { goSlide(+d.slideTo); return; }
    if (t.hasAttribute("data-sent")) { setTimeout(function () { cart = {}; save(); updateBadge(); $("drawerTitle").textContent = "Order sent"; $("cartBody").innerHTML = '<p>Thank you. Once your message reaches us, we confirm your order.</p>' + payBlock() + '<button class="btn yellow block" data-closecart>Keep shopping</button>'; }, 400); return; }
    if (d.gal != null) { setGal(+d.gal); return; }
    if (d.gstep) { setGal(gal.i + +d.gstep); return; }
    if (d.add) { var vs = t.closest("#productDlg") ? $("vsel") : null; add(+d.add, vs ? vs.value : ""); if (t.hasAttribute("data-closedlg")) closeDlg(); }
    else if (d.view) view(+d.view);
    else if (d.cat) { state.cat = d.cat; renderChips(); renderGrid(); if (t.tagName === "BUTTON") $("shop").scrollIntoView(); }
    else if (d.inc) { cart[d.inc]++; save(); updateBadge(); renderCart(); }
    else if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; save(); updateBadge(); renderCart(); }
    else if (d.rm) { delete cart[d.rm]; save(); updateBadge(); renderCart(); }
    else if (t.hasAttribute("data-checkout")) { step = "checkout"; renderCart(); }
    else if (t.hasAttribute("data-back")) { step = "cart"; renderCart(); }
    else if (t.hasAttribute("data-closecart")) { closeCart(); }
    else if (t.hasAttribute("data-copy")) {
      var txt = $("orderBox").textContent;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast("Order copied"); }, function () {
        var r = document.createRange(); r.selectNodeContents($("orderBox")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Press copy to finish");
      });
    }
  });
  document.addEventListener("submit", function (e) { if (e.target.id === "coForm") { e.preventDefault(); submitOrder(e.target); } });
  $("openCart").addEventListener("click", function () { openCart("cart"); });
  $("closeCart").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen()) closeCart(); });
  $("searchForm").addEventListener("submit", function (e) { e.preventDefault(); document.getElementById("shop").scrollIntoView(); });
  $("catSel").addEventListener("change", function (e) { state.cat = e.target.value; renderChips(); renderGrid(); });
  $("q").addEventListener("input", function (e) { state.q = e.target.value; renderGrid(); });

  /* ---------- homepage: hero row + picks boxes ---------- */
  function mini(p, showPrice, eager, kind) {
    return '<button class="mini" data-view="' + p.id + '"><span class="mt" style="' + tileBg(p) + '">' + tile(p, 0, kind || "mini", eager) + '</span><span class="ml">' + esc(p.name) + (showPrice ? "<small>" + priceText(p) + "</small>" : "") + "</span></button>";
  }
  function pick(filter, n) { return PRODUCTS.filter(filter).slice(0, n); }
  function inCat(cat) {
    return function (p) { return cat === "All" || p.category === cat; };
  }
  var cur = 0, nSlides = 0, paused = false;
  function renderSlider() {
    var B = window.BANNERS || [];
    nSlides = B.length;
    $("slides").innerHTML = B.map(function (b, i) {
      var img = b.image ? ' style="background-image:url(\'' + esc(b.image) + '\')"' : "";
      var prods = b.image ? [] : pick(inCat(b.cat || "All"), 3);
      return '<article class="slide t-' + esc(b.theme || "sun") + (b.image ? " has-img" : "") + '"' + img + ' role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + B.length + '">' +
        '<div class="s-copy"><h2>' + esc(b.title) + "</h2><p>" + esc(b.sub || "") + '</p><a class="btn yellow" href="#shop" data-cat="' + esc(b.cat || "All") + '">' + esc(b.button || "Shop now") + "</a></div>" +
        '<div class="s-prods">' + prods.map(function (p) { return mini(p, true, i === 0); }).join("") + "</div></article>";
    }).join("");
    $("dots").innerHTML = B.map(function (b, i) { return '<button data-slide-to="' + i + '" aria-label="Show banner ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") + "></button>"; }).join("");
    document.querySelector(".slider").hidden = !nSlides;
  }
  function goSlide(i) {
    if (!nSlides) return;
    var s = $("slides"); cur = (i + nSlides) % nSlides;
    s.scrollTo({ left: cur * s.clientWidth, behavior: "smooth" });
  }
  function syncDots() {
    var s = $("slides"), n = Math.round(s.scrollLeft / (s.clientWidth || 1));
    if (n === cur && $("dots").children[n] && $("dots").children[n].hasAttribute("aria-current")) return;
    cur = n;
    Array.prototype.forEach.call($("dots").children, function (d, k) { if (k === cur) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
  }
  function startAutoplay() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = document.querySelector(".slider");
    ["mouseenter", "focusin", "touchstart"].forEach(function (e) { box.addEventListener(e, function () { paused = true; }, { passive: true }); });
    ["mouseleave", "focusout", "touchend"].forEach(function (e) { box.addEventListener(e, function () { paused = false; }, { passive: true }); });
    setInterval(function () { if (!paused && !document.hidden) goSlide(cur + 1); }, 5500);
  }
  function renderBoxes() {
    var boxes = CATS.map(function (c) {
      return { t: c, cat: c, items: pick(function (p) { return p.category === c; }, 4) };
    }).filter(function (b) { return b.items.length > 1; }).slice(0, 4);
    $("boxes").innerHTML = boxes.map(function (b) {
      return '<div class="box4"><h2>' + esc(b.t) + '</h2><div class="quad">' + b.items.map(function (p) { return mini(p, false, true, "box"); }).join("") +
        '</div><a class="more" href="#shop" data-cat="' + esc(b.cat) + '">See more</a></div>';
    }).join("");
  }

  /* ---------- search engines: structured data for each product ---------- */
  function renderSchema() {
    var cur = S.currency === "$" ? "USD" : S.currency;
    var items = PRODUCTS.map(function (p) {
      var o = { "@type": "Product", name: p.name, description: p.desc, category: p.category, keywords: (p.keywords || []).join(", "),
        image: imgs(p).map(function (x) { return new URL(imgSrc(x, x[x.length - 1]), location.href).href; }), brand: { "@type": "Brand", name: S.name } };
      o.url = productUrl(p);
      if (p.specs && p.specs.length) o.additionalProperty = p.specs.map(function (x) { return { "@type": "PropertyValue", name: x[0], value: x[1] }; });
      if (isPriced(p)) o.offers = { "@type": "Offer", priceCurrency: cur, price: String(p.price), availability: "https://schema.org/InStock" };
      return o;
    });
    var el = document.createElement("script"); el.type = "application/ld+json";
    el.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": items });
    document.head.appendChild(el);
  }

  /* ---------- floating chat button ---------- */
  var fab = $("chatFab");
  // buttons and fields the chat button must never sit on
  var AVOID = ".wa,.btn,.addcart,.chip,.snav,.dots button,.more,.cart-btn,.qty button,.rm,.x,.gnav,.tn,.search button,.search input,.search select,.form input,.form textarea,.form button";
  function fabText() {
    if (dlg.open && gal.pid) { var p = find(gal.pid), vs = $("vsel"); return "Hello, I have a question about this product:\n\nProduct: " + p.name + "\nLink: " + productUrl(p) + "\nVariant: " + variantOf(p, vs ? vs.value : ""); }
    return "Hello KamalCart, I have a question.";
  }
  function updateFab() { fab.href = waLink(fabText()); }
  function returnFab() { if (fab.parentNode !== document.body) document.body.appendChild(fab); updateFab(); queueAvoid(); }
  // on phones the chat button sits above the pinned WhatsApp buttons of the pop-up
  function setCtaVar() {
    var c = dlg.querySelector(".p-cta"), phone = window.matchMedia && matchMedia("(max-width:700px)").matches;
    if (!phone || !c || !dlg.open) { dlg.style.setProperty("--ctaH", "0px"); return; }
    var top = dlg.getBoundingClientRect().bottom - c.offsetHeight;      // where the pinned buttons start
    dlg.style.setProperty("--ctaH", Math.max(0, innerHeight - top - 2) + "px");   // chat button bottom = 12px above them
  }
  var avoidQ = 0;
  function avoidFab() {
    avoidQ = 0;
    if (getComputedStyle(fab).display === "none") return;
    var r = fab.getBoundingClientRect(), hit = false, list = (dlg.open ? dlg : document).querySelectorAll(AVOID);
    for (var i = 0; i < list.length && !hit; i++) {
      var el = list[i]; if (!dlg.open && el.closest("dialog, .drawer")) continue;
      var b = el.getBoundingClientRect(); if (!b.width || !b.height) continue;
      if (b.right > r.left - 4 && b.left < r.right + 4 && b.bottom > r.top - 4 && b.top < r.bottom + 4) hit = true;
    }
    fab.classList.toggle("dim", hit);
  }
  function queueAvoid() { if (!avoidQ) avoidQ = requestAnimationFrame(avoidFab); }
  window.addEventListener("scroll", queueAvoid, { passive: true });
  dlg.addEventListener("scroll", queueAvoid, { passive: true });
  window.addEventListener("resize", function () { setCtaVar(); queueAvoid(); });
  new MutationObserver(queueAvoid).observe(document.body, { childList: true, subtree: true });

  /* ---------- init ---------- */
  $("payInfo").textContent = S.payments;
  $("yr").textContent = new Date().getFullYear();
  $("notice").textContent = "Visa and Mastercard  |  Price and shipping on WhatsApp";
  $("catSel").innerHTML = ["All"].concat(CATS).map(function (c) { return '<option value="' + esc(c) + '">' + (c === "All" ? "All" : esc(c)) + "</option>"; }).join("");
  renderChips(); renderGrid(); renderSlider(); renderBoxes(); renderSchema(); updateBadge(); updateFab(); openFromHash(); queueAvoid();
  settle();
  var settleQ = 0;
  new MutationObserver(function () { if (!settleQ) settleQ = requestAnimationFrame(function () { settleQ = 0; settle(); }); }).observe(document.body, { childList: true, subtree: true });
  // after the page has loaded, fetch the small photos of the other slides so a slide never shows an empty box
  window.addEventListener("load", function () { setTimeout(function () { Array.prototype.forEach.call(document.querySelectorAll(".slide .pimg"), function (i) { i.loading = "eager"; }); }, 600); });
  $("slides").addEventListener("scroll", syncDots, { passive: true });
  startAutoplay();
})();
