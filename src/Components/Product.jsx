import { CartContext } from "../store/shopping-cart-context";
import { useContext, useEffect, useRef } from "react";
import { publicUrl } from "../helpers";
import addToCartBtn from "../assets/icon-add-to-cart.svg";
import incrementIcon from "../assets/icon-increment-quantity.svg";
import decrementIcon from "../assets/icon-decrement-quantity.svg";
export default function Product({ product, isSelected, quantity }) {
  const { addToCart, incrementProduct, decrementProduct } =
    useContext(CartContext);
  const controlsRef = useRef(null);
  const moveFocus = useRef(false);

  // Adding the first item or removing the last one replaces the pressed button,
  // so move keyboard focus to the button that took its place
  useEffect(() => {
    if (moveFocus.current) {
      controlsRef.current.querySelector("button").focus();
      moveFocus.current = false;
    }
  }, [isSelected]);

  function handleAdd() {
    moveFocus.current = true;
    addToCart(product);
  }

  function handleDecrement() {
    moveFocus.current = quantity === 1;
    decrementProduct(product);
  }

  return (
    <div className="product">
      <div className="product-photo" ref={controlsRef}>
        <img
          loading="lazy"
          width="502"
          height="480"
          src={publicUrl(product.image.desktop)}
          alt={`${product.name}`}
          className={`product-img ${isSelected ? "active" : ""}`}
        />
        {isSelected ? (
          <div className="btn-div active">
            <button
              type="button"
              className="btn"
              aria-label={`Increase quantity of ${product.name}`}
              onClick={() => incrementProduct(product)}
            >
              <img src={incrementIcon} alt="" />
            </button>
            <span className="counter">{quantity}</span>
            <button
              type="button"
              className="btn"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={handleDecrement}
            >
              <img src={decrementIcon} alt="" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn-div add-to-cart-btn"
            aria-label={`Add to Cart: ${product.name}`}
            onClick={handleAdd}
          >
            <img src={addToCartBtn} alt="" />
            <span className="bold">Add to Cart</span>
          </button>
        )}
      </div>
      <ul className="product-prices-list">
        <li className="product-category">{product.category}</li>
        <li className="product-name">{product.name}</li>
        <li className="product-price">${product.price.toFixed(2)}</li>
      </ul>
    </div>
  );
}
