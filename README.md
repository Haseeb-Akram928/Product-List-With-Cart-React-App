🛒 Dessert Shop – Shopping Cart App

A React-based shopping cart application where users can browse desserts, add/remove items, update quantities, and confirm their order with a smooth checkout experience.

✨ Features

📋 Product Listing – Displays desserts from a JSON file.

➕ Add to Cart – Add items to the cart with a single click.

🔄 Increment/Decrement – Adjust item quantities directly in the cart or product list.

❌ Remove Items – Delete products from the cart.

💰 Dynamic Totals – Automatically calculates item totals and overall order cost.

✅ Checkout Dialog – Order confirmation popup with a summary of items.

🌱 Carbon Neutral Notice – Includes a fun eco-friendly delivery message.

🧹 Empty Cart State – Shows a placeholder illustration when no items are in the cart.

🖼️ Screenshots
🛒 Empty Cart
![App Screenshot](./src/images/empty-cart.png)

🍰 Active Cart
![App Screenshot](./src/images/active-state.png)

✅ Checkout Confirmation
![App Screenshot](./src/images/checkout-state.png)

🚀 Getting Started

Prerequisites
Node.js (v16 or later)
npm or yarn

🏗️ Tech Stack

⚛️ React (useState, useContext)
📦 Context API (for cart state management)
🎨 CSS (custom styling)
📄 JSON (for product data)

📂 Project Structure
src/
┣ Components/
┃ ┣ Product.jsx
┃ ┣ Cart.jsx
┃ ┣ CartItem.jsx
┃ ┣ Dialog.jsx
┃ ┣ ConfirmationItem.jsx
┃ ┗ ...
┣ store/
┃ ┗ shopping-cart-context.js
┣ data.json
┣ App.jsx
┣ App.css
