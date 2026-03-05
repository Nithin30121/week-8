import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductList() {
  return (
    <section className="products-section">
      <div className="container">
        <div className="products-header">
          <p>Featured Collection</p>
          <h2>Choose your next Apple device</h2>
        </div>
        <div className="product-list">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
