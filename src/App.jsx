import { useState } from "react";
import products from "./data.json";
import Product from "./Components/Product";
import Cart from "./Components/Cart";
import "./App.css";
import Dialog from "./Components/Dialog";
import { CartContext } from "./store/shopping-cart-context";

function App() {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  function addToCart(product) {
    setCart((prevProducts) => [...prevProducts, { ...product, quantity: 1 }]);
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function incrementProduct(product) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decrementProduct(product) {
    setCart((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  }

  function handleConfirmOrder() {
    setCart([]);
    setIsOpen(false);
  }

  const cartCtx = {
    cart: cart,
    isOpen: isOpen,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    incrementProduct: incrementProduct,
    decrementProduct: decrementProduct,
    handleConfirmOrder: handleConfirmOrder,
    setIsOpen: setIsOpen,
  };

  return (
    <CartContext.Provider value={cartCtx}>
      <div className="container" inert={isOpen}>
        <div>
          <h1 className="main-heading">Desserts</h1>
          <div className="products">
            {products.map((product) => (
              <Product
                product={product}
                key={product.name}
                isSelected={cart.some((item) => item.id === product.id)}
                quantity={
                  cart.find((item) => item.id === product.id)?.quantity || 0
                }
              />
            ))}
          </div>
        </div>
        <Cart />
      </div>
      <Dialog />
    </CartContext.Provider>
  );
}

export default App;
