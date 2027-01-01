import { CartContext } from "../store/shopping-cart-context";
import { useContext } from "react";
import removeProduct from "../assets/icon-remove-item.svg";
export default function CartItem({ product, onRemoved }) {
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
      <button
        type="button"
        className="remove-product"
        aria-label={`Remove ${product.name} from cart`}
        onClick={() => {
          removeFromCart(product.id);
          onRemoved();
        }}
      >
        <img src={removeProduct} alt="" />
      </button>
    </div>
  );
}
