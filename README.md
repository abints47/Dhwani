# Dhwani

A clean, responsive fashion e-commerce website for **Dhwani**, built with plain HTML, CSS, and JavaScript.

## Overview

Dhwani is a static multi-page storefront with a premium dark theme, product browsing, cart management, and account pages. The project runs without any build tools or package dependencies.

## Features

- **Responsive UI** - optimized for desktop and mobile
- **Multi-page experience** - Home, Shop, About, Cart, Login, and Signup
- **Category filtering** - browse products by All, Men, Women, and Accessories
- **Shopping cart** - add, update, remove items with totals persisted in `localStorage`
- **Reusable shared logic** - common navbar, footer, cart, and product rendering
- **Lightweight setup** - no Node packages, bundlers, or frameworks

## Project Structure

```text
Dhwani/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   ├── logo.png
│   │   └── products/
│   └── js/
│       ├── cart-page.js
│       ├── common.js
│       └── shop.js
├── pages/
│   ├── about.html
│   ├── cart.html
│   ├── login.html
│   ├── shop.html
│   └── signup.html
├── .gitignore
├── index.html
└── README.md
```

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in your browser, or serve the project with any static file server.

Example using VS Code Live Server:
- Open the project folder.
- Run **Live Server** on `index.html`.

## Notes

- Cart data is stored in browser `localStorage` under the `cartItems` key.
- Wishlist data is stored in browser `localStorage` under the `wishlistItems` key and is shown on `pages/wishlist.html`.
- Product catalog data and shared behavior (navbar, cart, wishlist, footer, product cards) are in `assets/js/common.js`.
- Product prices in `assets/js/common.js` are varied dummy values for display only. Replace the product `price` values with real prices when MongoDB is connected. `SAMPLE_PRICE = 999` is only a fallback for products with no valid `price`, used in both product cards and the cart total.
