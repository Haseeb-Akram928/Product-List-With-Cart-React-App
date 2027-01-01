import { CartContext } from "../store/shopping-cart-context";
import { useContext, useEffect, useRef } from "react";
import { getOrderTotal, getTotalQuantity } from "../helpers";
import CartItem from "./CartItem";
import carbonNeutral from "../assets/icon-carbon-neutral.svg";
import emptyCart from "../assets/illustration-empty-cart.svg";
export default function Cart() {
  const { cart, isOpen, setIsOpen } = useContext(CartContext);
  const headingRef = useRef(null);
  const confirmRef = useRef(null);
  const wasOpen = useRef(false);
  const wholeTotal = getOrderTotal(cart);

  // Give keyboard focus back to the cart when the confirmation closes
  useEffect(() => {
    if (wasOpen.current && !isOpen) {
      (confirmRef.current ?? headingRef.current).focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  return (
    <div className="cart">
      <h2
        className="cart-heading"
        ref={headingRef}
        tabIndex={-1}
        aria-live="polite"
        aria-atomic="true"
      >
        Your Cart({getTotalQuantity(cart)})
      </h2>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <img
            src={emptyCart}
            alt="empty Cart"
            className="empty-cart-img"
          />
          <p>Your added items will appear here</p>
        </div>
      ) : (
        <>
          {cart.map((product) => (
            <CartItem
              product={product}
              key={product.id}
              onRemoved={() => headingRef.current.focus({ preventScroll: true })}
            />
          ))}
          <div className="whole-total">
            <span>Order Total</span>
            <span className="whole-total-value">${wholeTotal.toFixed(2)}</span>
          </div>
          <div className="carbon-neutral">
            <img src={carbonNeutral} alt="" />
            <p>
              This is <span className="bold">carbon neutral</span> delivery
            </p>
          </div>

          <button
            className="confirm-order"
            ref={confirmRef}
            onClick={() => setIsOpen((prevState) => !prevState)}
          >
            Confirm Order
          </button>
        </>
      )}
    </div>
  );
}
