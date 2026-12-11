// ==========================================================================
// Dharshini Mobiles - Storefront Interactivity & Editorial UI
// ==========================================================================

const STORE_PHONE = "917539996507";

// Complete product catalog (all existing products, prices, descriptions & images preserved)
const PRODUCTS = [
  {
    id: 1,
    name: "5G Android Smartphone (128GB)",
    category: "android-phones",
    categoryLabel: "Android Phones",
    bestSellerLabel: "Smartphones",
    isBestSeller: true,
    price: 10000,
    desc: "6.5\" FHD+ display, 5000mAh battery, 50MP dual camera.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Pro Android Smartphone (8GB / 256GB)",
    category: "android-phones",
    categoryLabel: "Android Phones",
    isBestSeller: false,
    price: 15999,
    desc: "AMOLED 120Hz display, fast charging, 5G ready.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Wireless Earbuds & Airpods",
    category: "audio",
    categoryLabel: "Audio",
    isBestSeller: false,
    price: 400,
    desc: "Crystal clear calls, deep bass, compact charging case.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Bluetooth Neckband & Headphones",
    category: "audio",
    categoryLabel: "Audio",
    bestSellerLabel: "Bluetooth Neckbands",
    isBestSeller: true,
    price: 699,
    desc: "24-hour playback, magnetic earbuds, sweat resistant.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "High-Speed Pen Drive (64GB)",
    category: "storage",
    categoryLabel: "Storage",
    isBestSeller: false,
    price: 200,
    desc: "USB 3.0 compact flash drive for fast data transfer.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/SanDisk_Ultra_Flair_flash_drive.jpg?width=700"
  },
  {
    id: 6,
    name: "MicroSD Memory Card & Card Reader",
    category: "storage",
    categoryLabel: "Storage",
    isBestSeller: false,
    price: 350,
    desc: "Class 10 high-speed storage for phones & cameras.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sandisk_microSDXC_64GB_Ultra.jpg?width=700"
  },
  {
    id: 7,
    name: "Fast Charger & Type-C Adapter",
    category: "power",
    categoryLabel: "Power",
    isBestSeller: false,
    price: 300,
    desc: "20W-33W fast charging adapter with surge protection.",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "10000mAh Slim Power Bank",
    category: "power",
    categoryLabel: "Power",
    bestSellerLabel: "Power Banks",
    isBestSeller: true,
    price: 899,
    desc: "Dual USB output, fast charge support, pocket-friendly.",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    name: "Mobile Back Cover & Case",
    category: "protection",
    categoryLabel: "Protection",
    isBestSeller: false,
    price: 100,
    desc: "Slim shockproof protective back cover for daily drop safety.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Smartphone_with_case_cover_on_table.jpg?width=700"
  },
  {
    id: 13,
    name: "Tempered Glass Screen Protector",
    category: "protection",
    categoryLabel: "Protection",
    isBestSeller: false,
    price: 100,
    desc: "9H edge-to-edge crystal clear tempered glass screen guard.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wiki_application01.jpg?width=700"
  },
  {
    id: 10,
    name: "AMOLED Smart Watch",
    category: "wearables",
    categoryLabel: "Wearables",
    bestSellerLabel: "Smartwatches",
    isBestSeller: true,
    price: 1000,
    desc: "Bluetooth calling, heart-rate & step tracking, 7-day battery.",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    name: "Sport Fitness Band",
    category: "wearables",
    categoryLabel: "Wearables",
    isBestSeller: false,
    price: 1299,
    desc: "Lightweight fitness tracker with sleep & workout modes.",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    name: "Portable Bluetooth Speaker & OTG",
    category: "gadgets",
    categoryLabel: "Gadgets",
    isBestSeller: false,
    price: 600,
    desc: "Rich stereo sound, Type-C OTG adapter & 8-hour playback.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"
  }
];

const CATEGORIES = [
  { name: "Android Phones", filter: "android-phones", priceHint: "From ₹10,000", img: PRODUCTS[0].image },
  { name: "Audio", filter: "audio", priceHint: "From ₹400", img: PRODUCTS[2].image },
  { name: "Storage", filter: "storage", priceHint: "From ₹200", img: PRODUCTS[4].image },
  { name: "Power", filter: "power", priceHint: "From ₹300", img: PRODUCTS[7].image },
  { name: "Protection", filter: "protection", priceHint: "From ₹100", img: PRODUCTS[8].image },
  { name: "Wearables", filter: "wearables", priceHint: "From ₹1,000", img: PRODUCTS[10].image },
  { name: "Gadgets", filter: "gadgets", priceHint: "From ₹600", img: PRODUCTS[12].image },
  { name: "Mobile Repair", section: "repair", priceHint: "From ₹1,500", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80" }
];

const CATEGORY_LABELS = {
  "android-phones": "Android Phones",
  "audio": "Audio",
  "storage": "Storage",
  "power": "Power",
  "protection": "Protection",
  "wearables": "Wearables",
  "gadgets": "Gadgets"
};

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
      <rect width="400" height="500" fill="#F4ECE1"/>
      <rect x="145" y="150" width="110" height="200" rx="16" fill="#2A1512"/>
      <rect x="155" y="168" width="90" height="160" rx="8" fill="#4A181C"/>
    </svg>`
  );

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const formatINR = (amount) => "₹" + Number(amount).toLocaleString("en-IN");

// App State
const MAX_PRICE_LIMIT = 16000;
let activeCategory = "all";
let searchQuery = "";
let sortBy = "featured";
let maxPrice = MAX_PRICE_LIMIT;
let showCompleteCatalogue = false;
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("dharshini-cart") || "[]");
} catch {
  cart = [];
}

// DOM Elements
const bestSellersGrid = $("#bestSellersGrid");
const productGrid = $("#productGrid");
const emptyState = $("#emptyState");
const filterCategory = $("#filter-category");
const sortSelect = $("#sortSelect");
const priceRange = $("#price-range");
const priceLabel = $("#price-label");
const activeFiltersEl = $("#active-filters");
const resetFiltersBtn = $("#resetFiltersBtn");
const catalogueRemainingBtn = $("#catalogueRemainingBtn");
const catalogueAllBtn = $("#catalogueAllBtn");

const navSearchInput = $("#navSearchInput");
const searchResults = $("#search-results");

const cartItemsContainer = $("#cartItemsContainer");
const cartEmptyEl = $("#cartEmpty");
const cartSummaryEl = $("#cartSummary");
const cartTotalEl = $("#cartTotal");
const cartCountEl = $(".cart-count");
const cartHeadingCountEl = $(".cart-heading-count");
const checkoutWhatsAppBtn = $("#checkoutWhatsAppBtn");
const repairForm = $("#repairForm");

// Category Scroll Bar
function renderCategories() {
  const track = $("#category-track");
  if (!track) return;
  const html = CATEGORIES.map((cat) => {
    const attr = cat.filter
      ? `data-cat-filter="${cat.filter}"`
      : `data-cat-section="${cat.section}"`;
    return `
      <button type="button" class="category-item" ${attr} aria-label="Explore ${cat.name}">
        <div class="category-image-wrap">
          <img src="${cat.img}" alt="${cat.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        </div>
        <span class="category-name">${cat.name}</span>
        <span class="category-price-hint">${cat.priceHint}</span>
      </button>
    `;
  }).join("");
  track.innerHTML = html + html;

  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".category-item");
    if (!btn) return;
    if (btn.dataset.catFilter) {
      showCompleteCatalogue = true;
      setCategory(btn.dataset.catFilter);
      scrollToSection("products");
    } else if (btn.dataset.catSection) {
      scrollToSection(btn.dataset.catSection);
    }
  });
}

function setupCategoryScroll() {
  const container = $("#category-container");
  const track = $("#category-track");
  const prevBtn = $("#cat-prev");
  const nextBtn = $("#cat-next");
  if (!container || !track) return;

  let isPaused = false;
  let scrollPos = 0;
  let halfWidth = 0;
  const speed = 0.7;

  setTimeout(() => { halfWidth = track.scrollWidth / 2; }, 120);
  window.addEventListener("resize", () => { halfWidth = track.scrollWidth / 2; });

  function step() {
    if (!isPaused && halfWidth > 0) {
      scrollPos += speed;
      if (scrollPos >= halfWidth) scrollPos -= halfWidth;
      container.scrollLeft = scrollPos;
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  container.addEventListener("mouseenter", () => { isPaused = true; });
  container.addEventListener("mouseleave", () => { isPaused = false; });
  container.addEventListener("touchstart", () => { isPaused = true; }, { passive: true });
  container.addEventListener("touchend", () => {
    setTimeout(() => { isPaused = false; }, 1500);
  }, { passive: true });

  container.addEventListener("scroll", () => {
    if (isPaused && halfWidth > 0) {
      scrollPos = container.scrollLeft;
      if (scrollPos >= halfWidth) {
        container.scrollLeft = scrollPos - halfWidth;
        scrollPos = container.scrollLeft;
      }
    }
  });

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      isPaused = true;
      container.scrollBy({ left: -300, behavior: "smooth" });
      setTimeout(() => { isPaused = false; scrollPos = container.scrollLeft; }, 600);
    });
    nextBtn.addEventListener("click", () => {
      isPaused = true;
      container.scrollBy({ left: 300, behavior: "smooth" });
      setTimeout(() => { isPaused = false; scrollPos = container.scrollLeft; }, 600);
    });
  }
}

// Product Card Template (Reference Arch Card)
function buildProductCard(product, badgeText, index = 0) {
  return `
    <article class="product-card" style="animation-delay:${Math.min(index * 45, 360)}ms">
      <div class="product-image-button loupe-target">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
        />
        <span class="weave-loupe" aria-hidden="true" style="background-image:url('${product.image}')">
          <span class="loupe-motif">${badgeText}</span>
        </span>
      </div>
      <div class="product-meta">
        <div>
          <p class="product-weave">${badgeText}</p>
          <h3>${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
        </div>
        <span class="product-price">${formatINR(product.price)}</span>
      </div>
      <div class="quick-add-wrap">
        <button class="quick-add" type="button" onclick="addToCart(${product.id})">Add to bag</button>
      </div>
    </article>
  `;
}

// Render Best Sellers
function renderBestSellers() {
  const bestSellers = PRODUCTS.filter((item) => item.isBestSeller);
  bestSellersGrid.innerHTML = bestSellers
    .map((item, i) => buildProductCard(item, `Best Seller · ${item.bestSellerLabel}`, i))
    .join("");
}

function syncCatalogueButtons() {
  catalogueRemainingBtn.classList.toggle("active", !showCompleteCatalogue);
  catalogueAllBtn.classList.toggle("active", showCompleteCatalogue);
}

function renderActiveFilters() {
  activeFiltersEl.innerHTML = "";
  if (activeCategory !== "all") {
    const chip = document.createElement("span");
    chip.className = "active-filter-chip";
    chip.innerHTML = `Category: ${CATEGORY_LABELS[activeCategory] || activeCategory} <button type="button" aria-label="Remove category filter">×</button>`;
    chip.querySelector("button").addEventListener("click", () => setCategory("all"));
    activeFiltersEl.appendChild(chip);
  }
  if (maxPrice < MAX_PRICE_LIMIT) {
    const chip = document.createElement("span");
    chip.className = "active-filter-chip";
    chip.innerHTML = `Up to ${formatINR(maxPrice)} <button type="button" aria-label="Reset price filter">×</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      maxPrice = MAX_PRICE_LIMIT;
      priceRange.value = MAX_PRICE_LIMIT;
      renderProducts();
    });
    activeFiltersEl.appendChild(chip);
  }
}

// Render Complete Products Catalogue
function renderProducts() {
  syncCatalogueButtons();
  priceLabel.textContent = formatINR(maxPrice);
  renderActiveFilters();

  let filtered = PRODUCTS.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesCatalogueMode =
      showCompleteCatalogue || activeCategory !== "all" || q.length > 0 || !item.isBestSeller;
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesPrice = item.price <= maxPrice;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);

    return matchesCatalogueMode && matchesCategory && matchesPrice && matchesSearch;
  });

  if (sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = filtered
    .map((product, i) => buildProductCard(product, product.categoryLabel, i))
    .join("");
}

function setCategory(category) {
  activeCategory = category;
  filterCategory.value = category;
  renderProducts();
}

// Filter & Sort Listeners
filterCategory.addEventListener("change", (e) => {
  if (e.target.value !== "all") showCompleteCatalogue = true;
  setCategory(e.target.value);
});

sortSelect.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderProducts();
});

priceRange.addEventListener("input", (e) => {
  maxPrice = parseInt(e.target.value, 10);
  renderProducts();
});

catalogueRemainingBtn.addEventListener("click", () => {
  showCompleteCatalogue = false;
  setCategory("all");
});

catalogueAllBtn.addEventListener("click", () => {
  showCompleteCatalogue = true;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  searchQuery = "";
  navSearchInput.value = "";
  sortBy = "featured";
  sortSelect.value = "featured";
  maxPrice = MAX_PRICE_LIMIT;
  priceRange.value = MAX_PRICE_LIMIT;
  showCompleteCatalogue = true;
  setCategory("all");
});

// Search Drawer
function renderSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = "";
    return;
  }
  const results = PRODUCTS.filter((p) =>
    [p.name, p.desc, p.categoryLabel].join(" ").toLowerCase().includes(q)
  );
  searchResults.innerHTML = results.length
    ? results
        .map(
          (p) => `
      <button type="button" class="search-result" data-search-add="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        <div class="search-result-info">
          <strong>${p.name}</strong>
          <span>${p.categoryLabel}</span>
          <span class="sr-price">${formatINR(p.price)} · Tap to add to bag</span>
        </div>
      </button>
    `
        )
        .join("")
    : `<p class="search-empty">No matching products found.</p>`;
}

navSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderSearch(searchQuery);
  renderProducts();
});

searchResults.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-search-add]");
  if (!btn) return;
  addToCart(Number(btn.dataset.searchAdd));
  closeSearch();
});

// Cart / Bag Logic (Preserved)
window.addToCart = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} added to bag`);
};

window.changeQty = function (productId, delta) {
  const item = cart.find((c) => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== productId);
  }
  updateCartUI();
};

window.removeFromCart = function (productId) {
  cart = cart.filter((c) => c.id !== productId);
  updateCartUI();
};

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  cartCountEl.hidden = totalCount === 0;
  cartHeadingCountEl.textContent = `(${totalCount})`;
  const cartTriggerBtn = $(".cart-trigger");
  if (cartTriggerBtn) {
    cartTriggerBtn.setAttribute(
      "aria-label",
      `Open shopping bag, ${totalCount} ${totalCount === 1 ? "item" : "items"}`
    );
  }
  cartTotalEl.textContent = formatINR(totalPrice);
  checkoutWhatsAppBtn.disabled = cart.length === 0;

  try {
    localStorage.setItem("dharshini-cart", JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }

  if (cart.length === 0) {
    cartEmptyEl.style.display = "";
    cartSummaryEl.hidden = true;
    cartItemsContainer.innerHTML = "";
    return;
  }

  cartEmptyEl.style.display = "none";
  cartSummaryEl.hidden = false;

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span class="cart-item-price">${formatINR(item.price)}</span>
          <div class="cart-qty">
            <button type="button" onclick="changeQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-remove" type="button" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `
    )
    .join("");
}

// WhatsApp Cart Checkout (Preserved)
checkoutWhatsAppBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  const lines = cart.map(
    (item, idx) => `${idx + 1}. ${item.name} x${item.qty} - ${formatINR(item.price * item.qty)}`
  );
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const msg = `Hello Dharshini Mobiles (Keeranur), I would like to enquire/order:\n\n${lines.join(
    "\n"
  )}\n\nEstimated Total: ${formatINR(total)}`;
  window.open(`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Repair Service WhatsApp Form (Preserved)
repairForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#repairName").value.trim();
  const phone = $("#repairPhone").value.trim();
  const model = $("#repairModel").value.trim();
  const issue = $("#repairIssue").value;

  const msg = `Hello Dharshini Mobiles, I need a Mobile Repair Service:\nName: ${name}\nPhone: ${phone}\nModel: ${model}\nIssue: ${issue}`;
  window.open(`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  repairForm.reset();
  showToast("Opening WhatsApp for repair booking...");
});

// Drawers (Menu, Search, Cart)
const menuPanel = $("#menu-panel");
const menuBackdrop = $("#menu-backdrop");
const searchPanel = $("#search-panel");
const searchBackdrop = $("#search-backdrop");
const cartPanel = $("#cart-panel");
const cartBackdrop = $("#cart-backdrop");
const menuTrigger = $(".menu-trigger");

function openMenu() {
  menuPanel.classList.add("open");
  menuPanel.setAttribute("aria-hidden", "false");
  menuBackdrop.hidden = false;
  requestAnimationFrame(() => menuBackdrop.classList.add("open"));
  menuTrigger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  menuPanel.classList.remove("open");
  menuPanel.setAttribute("aria-hidden", "true");
  menuBackdrop.classList.remove("open");
  setTimeout(() => { menuBackdrop.hidden = true; }, 400);
  menuTrigger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function openSearch() {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchBackdrop.hidden = false;
  requestAnimationFrame(() => searchBackdrop.classList.add("open"));
  document.body.style.overflow = "hidden";
  setTimeout(() => navSearchInput.focus(), 350);
}
function closeSearch() {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
  searchBackdrop.classList.remove("open");
  setTimeout(() => { searchBackdrop.hidden = true; }, 400);
  document.body.style.overflow = "";
}

function openCart() {
  const toast = $("#cart-toast");
  if (toast) toast.classList.remove("show");
  updateCartUI();
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  requestAnimationFrame(() => cartBackdrop.classList.add("open"));
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartBackdrop.classList.remove("open");
  setTimeout(() => { cartBackdrop.hidden = true; }, 400);
  document.body.style.overflow = "";
}

menuTrigger.addEventListener("click", openMenu);
$$("[data-close-menu]").forEach((el) => el.addEventListener("click", closeMenu));
menuBackdrop.addEventListener("click", closeMenu);

$(".search-trigger").addEventListener("click", openSearch);
$$("[data-close-search]").forEach((el) => el.addEventListener("click", closeSearch));
searchBackdrop.addEventListener("click", closeSearch);

$(".cart-trigger").addEventListener("click", openCart);
$$("[data-close-cart]").forEach((el) => el.addEventListener("click", closeCart));
$$("[data-open-cart]").forEach((el) => el.addEventListener("click", openCart));
cartBackdrop.addEventListener("click", closeCart);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (menuPanel.classList.contains("open")) closeMenu();
    if (searchPanel.classList.contains("open")) closeSearch();
    if (cartPanel.classList.contains("open")) closeCart();
  }
});

// Smooth Section Navigation & Category Jump Links
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.addEventListener("click", (e) => {
  const navEl = e.target.closest("[data-nav]");
  if (navEl) {
    e.preventDefault();
    closeMenu();
    closeSearch();
    closeCart();
    scrollToSection(navEl.dataset.nav);
    return;
  }

  const jumpEl = e.target.closest("[data-category-jump]");
  if (jumpEl) {
    e.preventDefault();
    closeMenu();
    showCompleteCatalogue = true;
    setCategory(jumpEl.dataset.categoryJump);
    scrollToSection("products");
  }
});

// Toast Notification
let toastTimer;
function showToast(message) {
  const toast = $("#cart-toast");
  const copy = $("#toastMessage");
  if (!toast || !copy) return;
  copy.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// Header Scroll & Back to Top
const header = $(".site-header");
const backToTop = $("#back-to-top");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");

    if (window.scrollY > 600) backToTop.classList.add("show");
    else backToTop.classList.remove("show");
  },
  { passive: true }
);

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

// Initialize
$("#yearNow").textContent = new Date().getFullYear();
renderCategories();
setupCategoryScroll();
renderBestSellers();
renderProducts();
updateCartUI();
