import { CartContext } from "../store/shopping-cart-context";
import { useContext } from "react";
import { publicUrl } from "../helpers";
import addToCartBtn from "../assets/icon-add-to-cart.svg";
import incrementIcon from "../assets/icon-increment-quantity.svg";
import decrementIcon from "../assets/icon-decrement-quantity.svg";
export default function Product({ product, isSelected, quantity }) {
  const { addToCart, incrementProduct, decrementProduct } =
    useContext(CartContext);
  return (
    <div className="product">
      <img
        src={publicUrl(product.image.desktop)}
        alt={`${product.name}`}
        className={`product-img ${isSelected ? "active" : ""}`}
      />
      <ul className="product-prices-list">
        <li className="product-category">{product.category}</li>
        <li className="product-name">{product.name}</li>
        <li className="product-price">${product.price.toFixed(2)}</li>
      </ul>

      <div className={`btn-div ${isSelected ? "active" : ""}`}>
        <div className="add-to-cart-btn">
          {isSelected ? (
            <>
              <img
                src={incrementIcon}
                alt="a add + icon"
                className="btn"
                onClick={() => incrementProduct(product)}
              />
              <span className="counter">{quantity}</span>
              <img
                src={decrementIcon}
                alt="a - icon"
                className="btn"
                onClick={() => decrementProduct(product)}
              />
            </>
          ) : (
            <div className="special-div" onClick={() => addToCart(product)}>
              <img src={addToCartBtn} alt="A empty cart icon" />
              <span className="bold">Add to Cart</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
