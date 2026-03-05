import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { getCartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <h2 className="brand">React Store</h2>
        <div className="cart-pill" aria-label="cart item count">
          Cart
          <span>{getCartCount()}</span>
        </div>
      </div>
    </nav>
  );
}
