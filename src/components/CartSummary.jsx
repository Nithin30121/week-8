import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function CartSummary() {
  const { cartItems, getCartTotal } = useCart();

  return (
    <section className="cart-summary-container">
      <div className="container">
        <div className="cart-summary-header">
          <p>Your Selection</p>
          <h2>Shopping Cart</h2>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart-message">Your cart is empty. Add a product to begin.</p>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-total-card">
              <h3>Order Total</h3>
              <p>{currency.format(getCartTotal())}</p>
              <button className="btn btn-checkout">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
