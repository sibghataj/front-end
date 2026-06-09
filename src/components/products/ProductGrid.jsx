/**
 * ProductGrid.jsx — Titled responsive grid of ProductCard tiles
 *
 * Typography: heading-md · Spacing: section-gap, gap-md
 */
import ProductCard from "./ProductCard";

const ProductGrid = ({ title, products }) => (
  <div className="section-gap">
    <h2 className="heading-md mb-lg">{title}</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  </div>
);

export default ProductGrid;
