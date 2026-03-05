import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import CartSummary from "../components/CartSummary";

export default function Shop() {
  return (
    <div className="app-shell">
      <Navbar />
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-kicker">Premium Storefront</p>
          <h1>Technology, thoughtfully presented.</h1>
          <p>
            Discover curated products with a refined shopping experience inspired
            by modern product design.
          </p>
        </div>
      </section>
      <ProductList />
      <section className="image-banner">
        <h2>Built with clarity, speed, and elegance.</h2>
      </section>
      <CartSummary />
    </div>
  );
}
