/**
 * ProductDetail.jsx — Single product view (image, qty, add/buy, related items)
 *
 * Folder: src/components/products/
 * Used by: pages/ProductDetailPage.jsx
 */
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../store/cartSlice";
import { getRelatedProducts } from "../../data/products";
import ProductCard from "./ProductCard";

const ProductDetail = ({ product }) => {
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const related = getRelatedProducts(product.slug, 4);

  const handleAdd = () => {
    dispatch(
      addToCart({
        slug: product.slug,
        name: product.name,
        img: product.img,
        price: product.price,
        quantity: qty,
      })
    );
  };

  const handleBuyNow = () => {
    handleAdd();
    navigate("/cart");
  };

  return (
    <div className="py-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl mb-2xl">
        <div className="bg-surface rounded-card p-xl flex items-center justify-center shadow-sm">
          <img
            src={product.img}
            alt={product.name}
            className="max-w-full max-h-[400px] object-contain"
          />
        </div>

        <div>
          <p className="text-small uppercase tracking-wide mb-sm">{product.category}</p>
          <h1 className="heading-lg">{product.name}</h1>
          <p className="product-price text-primary mt-md">{product.price}</p>

          {product.badge && (
            <span className="inline-block mt-sm text-small bg-green-100 text-green-700 px-sm py-xs rounded font-semibold">
              Save {product.badge}
            </span>
          )}
          {product.delivery && <p className="text-small mt-sm">{product.delivery}</p>}
          <p className="text-body mt-lg">{product.description}</p>

          <div className="flex items-center gap-md mt-lg">
            <span className="text-small">Quantity:</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="qty-btn"
            >
              −
            </button>
            <span className="w-8 text-center text-body font-medium">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="qty-btn"
            >
              +
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-md mt-lg">
            <button type="button" onClick={handleAdd} className="btn-outline flex-1">
              Add to Cart
            </button>
            <button type="button" onClick={handleBuyNow} className="btn-primary flex-1">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div>
          <h2 className="heading-md mb-lg">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md justify-items-center">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
