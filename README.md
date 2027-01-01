# 🛒 Dessert Shop – Shopping Cart App

A React-based shopping cart application where users can browse desserts, add/remove items, update quantities, and confirm their order with a smooth checkout experience.

## ✨ Features

- 📋 **Product Listing** – Displays desserts from a JSON file.
- ➕ **Add to Cart** – Add items to the cart with a single click.
- 🔄 **Increment/Decrement** – Adjust item quantities directly in the product list.
- ❌ **Remove Items** – Delete products from the cart.
- 💰 **Dynamic Totals** – Automatically calculates item totals and overall order cost.
- ✅ **Checkout Dialog** – Order confirmation popup with a summary of items.
- 🌱 **Carbon Neutral Notice** – Includes a fun eco-friendly delivery message.
- 🧹 **Empty Cart State** – Shows a placeholder illustration when no items are in the cart.
- ⌨️ **Keyboard Support** – Every control is a labelled button, and the popup closes with Escape.

## 🖼️ Screenshots

_Taken before the cart heading counted every item; it now shows the total quantity instead of the number of different desserts._

### 🛒 Empty Cart

![Dessert list next to an empty cart](./src/images/empty-cart.png)

### 🍰 Active Cart

![Dessert list with four desserts in the cart](./src/images/active-state.png)

### ✅ Checkout Confirmation

![Order confirmation popup with the order summary](./src/images/checkout-state.png)

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) 24 LTS (24.15 or later) and npm.

```bash
git clone https://github.com/Haseeb-Akram928/Product-List-With-Cart-React-App.git
cd Product-List-With-Cart-React-App
npm install
npm run dev
```

Then open the address printed in the terminal (http://localhost:5173 by default).

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally     |
| `npm test`        | Runs the tests                          |
| `npm run lint`    | Checks the code with ESLint             |

To host the app under a sub-path, set [`base`](https://vite.dev/config/shared-options.html#base) in `vite.config.js`.

## 🏗️ Tech Stack

- ⚛️ React 19 (hooks)
- 📦 Context API (for cart state management)
- 🎨 CSS (custom styling)
- 📄 JSON (for product data)
- ⚡ Vite, with Vitest and Testing Library for the tests

## 📂 Project Structure

```text
public/                          Product photos and favicon
src/
┣ assets/                        Icons and illustration
┣ Components/
┃ ┣ Product.jsx                  Dessert card with its cart button
┃ ┣ Cart.jsx
┃ ┣ CartItem.jsx
┃ ┣ Dialog.jsx                   Order confirmation popup
┃ ┗ ConfirmationItem.jsx
┣ images/                        README screenshots
┣ store/
┃ ┗ shopping-cart-context.jsx
┣ App.jsx                        Cart state and actions
┣ App.test.jsx
┣ App.css
┣ data.json                      Product data
┣ helpers.js                     Image URLs and cart totals
┗ main.jsx
```

## ⚠️ Limitations

- Confirming an order only happens in the browser: there is no payment, no backend, and nothing is sent anywhere.
- The cart is kept in memory, so it is empty again after a page reload.
