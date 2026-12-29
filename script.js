/* ==========================================================================
   Kora Studio — App Logic
   Uses small, focused functions and plain DOM APIs (no frameworks or modules).
   ========================================================================== */

const STORAGE_KEY = "kora_studio_cart_v1";
const FREE_DELIVERY_THRESHOLD = 2000;
const DELIVERY_FEE = 99;

// App state: cart stores [{ id, qty }], filters track the current catalog view
const state = {
  cart: [],
  search: "",
  category: "All",
  sort: "featured",
  lastFocused: null
};

// Format numbers as Indian Rupees without decimal paise (e.g., ₹8,499)
const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

let toastTimer = null;

// Cache frequently used DOM elements once on load
const el = {
  productGrid: document.getElementById("productGrid"),
  emptyCatalog: document.getElementById("emptyCatalog"),
  categoryFilters: document.getElementById("categoryFilters"),
  resultsCount: document.getElementById("resultsCount"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  sortSelect: document.getElementById("sortSelect"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartBadge: document.getElementById("cartBadge"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  drawerItemCount: document.getElementById("drawerItemCount"),
  cartItems: document.getElementById("cartItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartDelivery: document.getElementById("cartDelivery"),
  deliveryHint: document.getElementById("deliveryHint"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),

  modalBackdrop: document.getElementById("modalBackdrop"),
  checkoutModal: document.getElementById("checkoutModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  checkoutContent: document.getElementById("checkoutContent"),
  checkoutItems: document.getElementById("checkoutItems"),
  checkoutSubtotal: document.getElementById("checkoutSubtotal"),
  checkoutDelivery: document.getElementById("checkoutDelivery"),
  checkoutTotal: document.getElementById("checkoutTotal"),
  checkoutForm: document.getElementById("checkoutForm"),
  customerName: document.getElementById("customerName"),
  customerEmail: document.getElementById("customerEmail"),
  customerAddress: document.getElementById("customerAddress"),
  nameError: document.getElementById("nameError"),
  emailError: document.getElementById("emailError"),
  addressError: document.getElementById("addressError"),
  orderSuccess: document.getElementById("orderSuccess"),
  orderSuccessMessage: document.getElementById("orderSuccessMessage"),
  orderRefId: document.getElementById("orderRefId"),
  continueShoppingBtn: document.getElementById("continueShoppingBtn"),

  toast: document.getElementById("toast")
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

function formatINR(amount) {
  return inrFormatter.format(amount);
}

function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) || null;
}

// Safely read cart from localStorage, ignoring missing or corrupted entries
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        Number.isInteger(item.qty) &&
        item.qty > 0 &&
        getProductById(item.id) !== null
    );
  } catch (err) {
    return [];
  }
}

// Persist cart in localStorage so it survives page refreshes
function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch (err) {
    // Storage may be disabled in strict privacy modes; fail quietly.
  }
}

// Calculate item count, subtotal, delivery fee, and grand total
function getCartTotals() {
  let itemCount = 0;
  let subtotal = 0;

  for (const item of state.cart) {
    const product = getProductById(item.id);
    if (!product) continue;
    itemCount += item.qty;
    subtotal += product.price * item.qty;
  }

  const delivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

  return {
    itemCount,
    subtotal,
    delivery,
    total: subtotal + delivery
  };
}

// Show a brief non-blocking notification message at the bottom of the screen
function showToast(message) {
  clearTimeout(toastTimer);
  el.toast.textContent = message;
  el.toast.classList.add("is-visible");

  toastTimer = setTimeout(() => {
    el.toast.classList.remove("is-visible");
  }, 2400);
}

// Keep keyboard focus inside an open drawer or modal when pressing Tab
function trapFocus(event, container) {
  if (event.key !== "Tab") return;

  const focusable = container.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* --------------------------------------------------------------------------
   Product Catalog: Filtering, Sorting & Rendering
   -------------------------------------------------------------------------- */

function getCategories() {
  const unique = new Set(PRODUCTS.map((product) => product.category));
  return ["All", ...unique];
}

function renderCategoryPills() {
  el.categoryFilters.textContent = "";

  for (const category of getCategories()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pill-btn";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(state.category === category));
    button.addEventListener("click", () => {
      state.category = category;
      renderCategoryPills();
      renderProducts();
    });
    el.categoryFilters.appendChild(button);
  }
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  const matches = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.category === "All" || product.category === state.category;
    const matchesSearch =
      query === "" || product.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  // Sort a copy so the original PRODUCTS array order stays intact for "Featured"
  const sorted = [...matches];
  if (state.sort === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sorted;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  // Image area with bespoke inline SVG from products.js
  const media = document.createElement("div");
  media.className = "product-media";
  media.style.backgroundColor = product.bg || "#f2f0eb";
  media.innerHTML = product.svg;

  const tag = document.createElement("span");
  tag.className = "category-tag";
  tag.textContent = product.category;
  media.appendChild(tag);

  // Card text content
  const body = document.createElement("div");
  body.className = "product-body";

  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "product-desc";
  desc.textContent = product.description;

  const footer = document.createElement("div");
  footer.className = "product-footer";

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatINR(product.price);

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn-primary btn-add";
  addBtn.textContent = "Add to Cart";
  addBtn.setAttribute("aria-label", `Add ${product.name} to cart`);
  addBtn.addEventListener("click", () => {
    addToCart(product.id);
    // Give brief inline confirmation on the clicked button
    addBtn.textContent = "Added ✓";
    addBtn.classList.add("added");
    setTimeout(() => {
      addBtn.textContent = "Add to Cart";
      addBtn.classList.remove("added");
    }, 900);
  });

  footer.append(price, addBtn);
  body.append(title, desc, footer);
  card.append(media, body);
  return card;
}

function renderProducts() {
  const list = getFilteredProducts();
  el.productGrid.textContent = "";

  const noun = list.length === 1 ? "product" : "products";
  el.resultsCount.textContent = `Showing ${list.length} of ${PRODUCTS.length} ${noun}`;

  if (list.length === 0) {
    el.productGrid.hidden = true;
    el.emptyCatalog.hidden = false;
    return;
  }

  el.productGrid.hidden = false;
  el.emptyCatalog.hidden = true;

  for (const product of list) {
    el.productGrid.appendChild(createProductCard(product));
  }
}

function resetFilters() {
  state.search = "";
  state.category = "All";
  state.sort = "featured";
  el.searchInput.value = "";
  el.clearSearchBtn.hidden = true;
  el.sortSelect.value = "featured";
  renderCategoryPills();
  renderProducts();
}

/* --------------------------------------------------------------------------
   Shopping Cart State & Rendering
   -------------------------------------------------------------------------- */

function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  renderCart();
  bumpCartBadge();
  showToast(`Added ${product.name} to cart`);
}

function updateQuantity(productId, delta) {
  const index = state.cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  const nextQty = state.cart[index].qty + delta;
  if (nextQty <= 0) {
    removeFromCart(productId);
    return;
  }

  state.cart[index].qty = nextQty;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  const product = getProductById(productId);
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
  if (product) {
    showToast(`Removed ${product.name} from cart`);
  }
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}

function bumpCartBadge() {
  el.cartBadge.classList.remove("bump");
  // Force a brief reflow so repeated clicks replay the scale pulse
  void el.cartBadge.offsetWidth;
  el.cartBadge.classList.add("bump");
  setTimeout(() => el.cartBadge.classList.remove("bump"), 220);
}

function createCartItemRow(item, product) {
  const row = document.createElement("div");
  row.className = "cart-item";

  const thumb = document.createElement("div");
  thumb.className = "cart-thumb";
  thumb.style.backgroundColor = product.bg || "#f2f0eb";
  thumb.innerHTML = product.svg;

  const info = document.createElement("div");
  info.className = "cart-item-info";

  const top = document.createElement("div");
  top.className = "cart-item-top";

  const titleWrap = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "cart-item-name";
  name.textContent = product.name;

  const unit = document.createElement("p");
  unit.className = "cart-item-unit";
  unit.textContent = `${formatINR(product.price)} each`;
  titleWrap.append(name, unit);

  const lineTotal = document.createElement("span");
  lineTotal.className = "cart-item-line-total";
  lineTotal.textContent = formatINR(product.price * item.qty);
  top.append(titleWrap, lineTotal);

  const actions = document.createElement("div");
  actions.className = "cart-item-actions";

  // Quantity stepper (- / qty / +)
  const qtyGroup = document.createElement("div");
  qtyGroup.className = "qty-control";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.className = "qty-btn";
  decBtn.textContent = "−";
  decBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
  decBtn.addEventListener("click", () => updateQuantity(product.id, -1));

  const qtyText = document.createElement("span");
  qtyText.className = "qty-value";
  qtyText.textContent = String(item.qty);
  qtyText.setAttribute("aria-label", `Quantity ${item.qty}`);

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.className = "qty-btn";
  incBtn.textContent = "+";
  incBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
  incBtn.addEventListener("click", () => updateQuantity(product.id, 1));

  qtyGroup.append(decBtn, qtyText, incBtn);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "Remove";
  removeBtn.setAttribute("aria-label", `Remove ${product.name} from cart`);
  removeBtn.addEventListener("click", () => removeFromCart(product.id));

  actions.append(qtyGroup, removeBtn);
  info.append(top, actions);
  row.append(thumb, info);
  return row;
}

function renderCart() {
  const { itemCount, subtotal, delivery, total } = getCartTotals();

  el.cartBadge.textContent = String(itemCount);
  el.openCartBtn.setAttribute(
    "aria-label",
    `Open shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
  );
  el.drawerItemCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  el.cartSubtotal.textContent = formatINR(subtotal);
  el.cartDelivery.textContent =
    subtotal === 0 ? "₹0" : delivery === 0 ? "Free" : formatINR(delivery);
  el.cartTotal.textContent = formatINR(total);

  if (subtotal === 0) {
    el.deliveryHint.textContent = `(Free above ${formatINR(FREE_DELIVERY_THRESHOLD)})`;
  } else if (subtotal < FREE_DELIVERY_THRESHOLD) {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    el.deliveryHint.textContent = `(Add ${formatINR(remaining)} more for free)`;
  } else {
    el.deliveryHint.textContent = "(Unlocked!)";
  }

  el.checkoutBtn.disabled = itemCount === 0;
  el.cartItems.textContent = "";

  if (state.cart.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.innerHTML = `
      <div class="cart-empty-icon" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
      </div>
      <h3>Your cart is empty</h3>
      <p>Add a few everyday essentials from the catalog to get started.</p>
    `;
    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "btn btn-secondary";
    browseBtn.textContent = "Browse products";
    browseBtn.addEventListener("click", closeCartDrawer);
    empty.appendChild(browseBtn);
    el.cartItems.appendChild(empty);
    return;
  }

  for (const item of state.cart) {
    const product = getProductById(item.id);
    if (!product) continue;
    el.cartItems.appendChild(createCartItemRow(item, product));
  }
}

/* --------------------------------------------------------------------------
   Cart Drawer Open / Close
   -------------------------------------------------------------------------- */

function openCartDrawer() {
  state.lastFocused = document.activeElement;
  el.cartBackdrop.hidden = false;
  el.cartDrawer.hidden = false;
  el.openCartBtn.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll", "drawer-open");

  // Trigger CSS transition on the next frame
  requestAnimationFrame(() => {
    el.cartBackdrop.classList.add("is-open");
    el.cartDrawer.classList.add("is-open");
    el.closeCartBtn.focus();
  });
}

function closeCartDrawer() {
  if (el.cartDrawer.hidden) return;
  el.cartBackdrop.classList.remove("is-open");
  el.cartDrawer.classList.remove("is-open");
  el.openCartBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");

  if (el.checkoutModal.hidden) {
    document.body.classList.remove("no-scroll");
  }

  setTimeout(() => {
    el.cartBackdrop.hidden = true;
    el.cartDrawer.hidden = true;
    if (el.checkoutModal.hidden && state.lastFocused) {
      state.lastFocused.focus();
    }
  }, 240);
}

/* --------------------------------------------------------------------------
   Checkout Preview Modal & Form Validation
   -------------------------------------------------------------------------- */

function renderCheckoutSummary() {
  const { subtotal, delivery, total } = getCartTotals();
  el.checkoutItems.textContent = "";

  for (const item of state.cart) {
    const product = getProductById(item.id);
    if (!product) continue;

    const li = document.createElement("li");
    li.className = "checkout-item";

    const left = document.createElement("div");
    const name = document.createElement("span");
    name.className = "checkout-item-name";
    name.textContent = product.name;

    const qty = document.createElement("span");
    qty.className = "checkout-item-qty";
    qty.textContent = `Qty: ${item.qty} × ${formatINR(product.price)}`;
    left.append(name, qty);

    const right = document.createElement("span");
    right.className = "checkout-item-total";
    right.textContent = formatINR(product.price * item.qty);

    li.append(left, right);
    el.checkoutItems.appendChild(li);
  }

  el.checkoutSubtotal.textContent = formatINR(subtotal);
  el.checkoutDelivery.textContent = delivery === 0 ? "Free" : formatINR(delivery);
  el.checkoutTotal.textContent = formatINR(total);
}

function clearFormErrors() {
  const fields = [
    [el.customerName, el.nameError],
    [el.customerEmail, el.emailError],
    [el.customerAddress, el.addressError]
  ];

  for (const [input, errorEl] of fields) {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    errorEl.textContent = "";
  }
}

function setFieldError(input, errorEl, message) {
  input.setAttribute("aria-invalid", "true");
  input.setAttribute("aria-describedby", errorEl.id);
  errorEl.textContent = message;
}

function validateCheckoutForm() {
  clearFormErrors();
  let firstInvalid = null;

  const name = el.customerName.value.trim();
  const email = el.customerEmail.value.trim();
  const address = el.customerAddress.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (name.length < 2) {
    setFieldError(el.customerName, el.nameError, "Please enter your full name (at least 2 characters).");
    firstInvalid = firstInvalid || el.customerName;
  }

  if (!emailPattern.test(email)) {
    setFieldError(el.customerEmail, el.emailError, "Please enter a valid email address.");
    firstInvalid = firstInvalid || el.customerEmail;
  }

  if (address.length < 10) {
    setFieldError(el.customerAddress, el.addressError, "Please enter a complete delivery address (at least 10 characters).");
    firstInvalid = firstInvalid || el.customerAddress;
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }

  return true;
}

function openCheckoutModal() {
  if (state.cart.length === 0) return;

  // Close the drawer cleanly before showing the modal
  el.cartBackdrop.classList.remove("is-open");
  el.cartDrawer.classList.remove("is-open");
  el.cartBackdrop.hidden = true;
  el.cartDrawer.hidden = true;
  el.openCartBtn.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");

  renderCheckoutSummary();
  clearFormErrors();
  el.checkoutContent.hidden = false;
  el.orderSuccess.hidden = true;
  el.checkoutModal.scrollTop = 0;

  el.modalBackdrop.hidden = false;
  el.checkoutModal.hidden = false;
  document.body.classList.add("no-scroll");

  requestAnimationFrame(() => {
    el.modalBackdrop.classList.add("is-open");
    el.checkoutModal.classList.add("is-open");
    el.customerName.focus();
  });
}

function closeCheckoutModal() {
  if (el.checkoutModal.hidden) return;
  el.modalBackdrop.classList.remove("is-open");
  el.checkoutModal.classList.remove("is-open");
  document.body.classList.remove("no-scroll");

  setTimeout(() => {
    el.modalBackdrop.hidden = true;
    el.checkoutModal.hidden = true;
    el.openCartBtn.focus();
  }, 220);
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (!validateCheckoutForm()) return;

  const { itemCount, total } = getCartTotals();
  const customerName = el.customerName.value.trim();
  const refNumber = Math.floor(1000 + Math.random() * 9000);

  el.orderRefId.textContent = `#KS-${refNumber}`;
  el.orderSuccessMessage.textContent =
    `Thanks, ${customerName}! Your demo order for ${itemCount} ${itemCount === 1 ? "item" : "items"} (${formatINR(total)}) has been previewed successfully.`;

  el.checkoutContent.hidden = true;
  el.orderSuccess.hidden = false;
  el.checkoutModal.scrollTop = 0;
  el.checkoutForm.reset();
  clearCart();
  el.continueShoppingBtn.focus();
}

/* --------------------------------------------------------------------------
   Event Wiring & Startup
   -------------------------------------------------------------------------- */

function bindEvents() {
  // Search input with instant filtering and clear button
  el.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    el.clearSearchBtn.hidden = state.search.length === 0;
    renderProducts();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    renderProducts();
    el.searchInput.focus();
  });

  el.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  el.resetFiltersBtn.addEventListener("click", resetFilters);

  // Cart drawer controls
  el.openCartBtn.addEventListener("click", openCartDrawer);
  el.closeCartBtn.addEventListener("click", closeCartDrawer);
  el.cartBackdrop.addEventListener("click", closeCartDrawer);
  el.checkoutBtn.addEventListener("click", openCheckoutModal);

  // Checkout modal controls
  el.closeModalBtn.addEventListener("click", closeCheckoutModal);
  el.modalBackdrop.addEventListener("click", closeCheckoutModal);
  el.continueShoppingBtn.addEventListener("click", closeCheckoutModal);
  el.checkoutForm.addEventListener("submit", handleCheckoutSubmit);

  // Clear just that field's error as soon as the user starts fixing it
  const formPairs = [
    [el.customerName, el.nameError],
    [el.customerEmail, el.emailError],
    [el.customerAddress, el.addressError]
  ];
  for (const [input, errorEl] of formPairs) {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
        errorEl.textContent = "";
      }
    });
  }

  // Global keyboard shortcuts: Escape closes overlays; Tab stays trapped inside
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!el.checkoutModal.hidden) {
        closeCheckoutModal();
      } else if (!el.cartDrawer.hidden) {
        closeCartDrawer();
      }
      return;
    }

    if (!el.checkoutModal.hidden) {
      trapFocus(event, el.checkoutModal);
    } else if (!el.cartDrawer.hidden) {
      trapFocus(event, el.cartDrawer);
    }
  });
}

function init() {
  state.cart = loadCart();
  renderCategoryPills();
  renderProducts();
  renderCart();
  bindEvents();
}

init();
