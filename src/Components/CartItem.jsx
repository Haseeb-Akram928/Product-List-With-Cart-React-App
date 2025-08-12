import { CartContext } from "../store/shopping-cart-context";
import { useContext } from "react";
import removeProduct from "../../public/icon-remove-item.svg";
export default function CartItem({ product }) {
  const { removeFromCart } = useContext(CartContext);
  const total = product.quantity * product.price;
  return (
    <div className="cart-item">
      <div className="cart-item-prices">
        <div className="cart-item-name">
          <p>{product.name}</p>
        </div>
        <div className="cart-item-quantity">
          <span className="bold-quantity">{product.quantity}x</span>
          <span>@ ${product.price.toFixed(2)}</span>
          <span className="semibold-total">${total.toFixed(2)}</span>
        </div>
      </div>
      <img
        src={removeProduct}
        alt=""
        className="remove-product"
        onClick={() => removeFromCart(product.id)}
      />
    </div>
  );
}
