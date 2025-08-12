import { createContext } from "react";

export const CartContext = createContext({
  cart: [],
  isOpen: false,
  addToCart: () => {},
  removeFromCart: () => {},
  incrementProduct: () => {},
  decrementProduct: () => {},
  handleConfirmOrder: () => {},
  setIsOpen: () => {},
});
