import { CartContext } from "../store/shopping-cart-context";
import { useContext, useEffect, useRef } from "react";
import { getOrderTotal } from "../helpers";
import orderConfirmed from "../assets/icon-order-confirmed.svg";
import ConfirmationItem from "./ConfirmationItem";
function Dialog() {
  const { isOpen, cart, handleConfirmOrder, setIsOpen } =
    useContext(CartContext);

  const popupRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    popupRef.current.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  const grandTotal = getOrderTotal(cart);
  return (
    <div
      className="overlay"
      onClick={(event) => {
        // Only the backdrop itself closes the popup, not clicks inside it
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-heading"
        tabIndex={-1}
        ref={popupRef}
      >
        <img src={orderConfirmed} alt="" />
        <h2 id="popup-heading">Order Confirmed</h2>
        <p className="margin-zero">We hope you enjoy your food!</p>
        <div className="orders">
          {cart.map((product) => (
            <ConfirmationItem product={product} key={product.id} />
          ))}
          <div className="orders-total">
            <span>Order Total</span>
            <span className="whole-total-value">${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <button className="confirm-order" onClick={() => handleConfirmOrder()}>
          Start New Order
        </button>
      </div>
    </div>
  );
}

export default Dialog;
