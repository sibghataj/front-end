/**
 * ProductCard.jsx — Reusable product tile (280px max, rounded-xl)
 *
 * Used in related-products grid on the product detail page.
 * Clicking opens /product/:slug
 */
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => (
  <Link to={`/product/${product.slug}`} className="product-card group mx-auto">
    <div className="aspect-square bg-surface p-md flex items-center justify-center overflow-hidden">
      <img
        src={product.img}
        alt={product.name}
        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-card"
      />
    </div>
    <div className="p-md">
      <h3 className="product-title truncate">{product.name}</h3>
      <p className="product-price text-primary mt-xs">{product.price}</p>
      {product.delivery && (
        <p className="text-small mt-xs uppercase">{product.delivery}</p>
      )}
    </div>
  </Link>
);

export default ProductCard;
