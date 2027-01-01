import { publicUrl } from "../helpers";

function ConfirmationItem({ product }) {
  const total = product.quantity * product.price;
  return (
    <div className="confirmed-item">
      <div className="prices">
        <img
          src={publicUrl(product.image.thumbnail)}
          alt={product.name}
          className="confirmation-img"
        />
        <div className="item-info">
          <p className="bold">{product.name}</p>
          <p className="item-info-prices">
            <span className="bold-quantity">{product.quantity}x</span>
            <span className="semibold-total ">${product.price.toFixed(2)}</span>
          </p>
        </div>
      </div>
      <span className="item-price">${total.toFixed(2)}</span>
    </div>
  );
}

export default ConfirmationItem;
