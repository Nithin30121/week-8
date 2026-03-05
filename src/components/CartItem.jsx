import { useState } from "react";
import { useCart } from "../context/CartContext";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  const [imageError, setImageError] = useState(false);

  return (
    <div className="cart-item-card">
      <div className="cart-item-image">
        {item.image && !imageError ? (
          <img src={item.image} alt={item.name} onError={() => setImageError(true)} loading="lazy" />
        ) : (
          <div className="cart-image-placeholder" />
        )}
      </div>
      <div className="cart-item-content">
        <h4>{item.name}</h4>
        <p className="cart-item-price">{currency.format(item.price)}</p>
      </div>
      <div className="cart-item-controls">
        <input
          type="number"
          value={item.quantity}
          min="1"
          onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
          className="quantity-input"
        />
        <button onClick={() => removeFromCart(item.id)} className="btn-remove" aria-label={`Remove ${item.name}`}>
          x
        </button>
      </div>
    </div>
  );
}
