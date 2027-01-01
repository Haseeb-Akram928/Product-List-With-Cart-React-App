import { CartContext } from "../store/shopping-cart-context";
import { useContext } from "react";
import orderConfirmed from "../assets/icon-order-confirmed.svg";
import ConfirmationItem from "./ConfirmationItem";
function Dialog() {
  const { isOpen, cart, handleConfirmOrder, setIsOpen } =
    useContext(CartContext);

  const grandTotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  return (
    <div
      className={`overlay ${isOpen ? "active" : ""}`}
      onClick={() => setIsOpen(false)}
    >
      <div className={`popup ${isOpen ? "active" : ""}`}>
        <img src={orderConfirmed} alt="confirmation icon" />
        <h2>Order Confirmed</h2>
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
