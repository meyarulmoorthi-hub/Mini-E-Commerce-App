# Kora Studio — Mini E-Commerce App

A clean, responsive, beginner-friendly mini e-commerce storefront built with **HTML**, **CSS**, and **vanilla JavaScript**. It runs directly by opening `index.html` in a browser — no frameworks, libraries, build tools, or local server required.

## Live Demo

> GitHub Pages link coming soon — once enabled, it will be available at:
> `https://meyarulmoorthi-hub.github.io/Mini-E-Commerce-App/`

## Features

- **Product catalog (14 curated items)**
  - Stored as a plain JS array in `products.js` with category, INR price (`₹`), description, and bespoke inline SVG artwork.
  - Live search by product name with a clear button.
  - Category filter pills (`All`, `Audio`, `Workspace`, `Everyday`, `Home`).
  - Sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Name: A to Z`).
  - Friendly `"No products found"` state with a one-click reset button.
- **Shopping cart**
  - `"Add to Cart"` button with brief inline confirmation and non-blocking toast notification.
  - Slide-over cart drawer with `+`, `−`, and `Remove` controls.
  - Live item count badge in the sticky header.
  - Accurate subtotal, delivery fee (free above ₹2,000, otherwise ₹99), and total in Indian Rupees (`₹`).
  - Empty-cart state and `localStorage` persistence across page refreshes.
- **Checkout preview modal (Demo)**
  - Displays items, quantities, line totals, subtotal, delivery, and grand total.
  - Form validation for full name, email address, and delivery address with inline accessible error messages.
  - Clearly labeled as a **demo checkout** with no real payment processed.
  - Submitting shows a confirmation message with a demo order reference (`#KS-XXXX`) and clears the cart.
  - Closes with the `X` button, outside backdrop click, or `Escape` key.
- **Responsive & accessible design**
  - Adapts smoothly across mobile, tablet, and desktop viewports.
  - Semantic HTML, ARIA labels, live regions, keyboard focus trapping in drawers/modals, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.

## Tech Stack

- **HTML5** — semantic structure and accessible markup
- **CSS3** — custom properties, Grid, Flexbox, and responsive breakpoints
- **Vanilla JavaScript (ES6+)** — DOM rendering, filtering/sorting, state, `localStorage`, and `Intl.NumberFormat("en-IN")`

No ES module imports, external dependencies, or build steps are used.

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/meyarulmoorthi-hub/Mini-E-Commerce-App.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it in any modern browser.

## Folder Structure

```text
Mini-E-Commerce-App/
├── index.html          # Semantic layout, cart drawer, checkout modal & toast
├── style.css           # Responsive styles, theme variables & transitions
├── products.js         # Product catalog array (14 items with inline SVGs)
├── script.js           # Filtering, sorting, cart persistence & checkout logic
├── screenshots/
│   ├── desktop-catalog.png
│   └── mobile-cart.png
├── .gitignore
└── README.md
```

## Screenshots

### Desktop Catalog
![Kora Studio desktop catalog](screenshots/desktop-catalog.png)

### Mobile Cart Drawer
<img src="screenshots/mobile-cart.png" alt="Kora Studio mobile cart drawer" width="320" />

## Disclaimer

This is a **portfolio demo project**. No real orders, user accounts, or payments are processed, and checkout form data is never sent to a server.
