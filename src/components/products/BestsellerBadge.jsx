/**
 * BestsellerBadge.jsx — "More to Love" product cards + orange feature bar
 *
 * Folder: src/components/products/
 * Grid: 1 col mobile → 2 tablet → 4 desktop
 * Cart button dispatches addToCart without leaving the page
 */
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaHeart, FaShoppingCart, FaSmile, FaThumbsUp, FaTruck, FaMobileAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { moreToLoveProducts } from "../../data/products";
import { addToCart } from "../../store/cartSlice";

const features = [
  { Icon: FaSmile, line1: "100% Satification", line2: "If You Unable" },
  { Icon: FaThumbsUp, line1: "Save 20% When You", line2: "Your Credit Card" },
  { Icon: FaTruck, line1: "Fast Shipping", line2: "If You Load PC" },
  { Icon: FaMobileAlt, line1: "14 Day Money Back", line2: "If You Unable" },
];

const BestsellerBadge = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        slug: product.slug,
        name: product.name,
        img: product.img,
        price: product.price,
        quantity: 1,
      })
    );
  };

  return (
    <section className="section-gap">
      <h2 className="heading-md text-center uppercase mb-xl">
        Best Sellers More to Love
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg mb-xl">
        {moreToLoveProducts.map((product) => (
          <Link key={product.slug} to={`/product/${product.slug}`} className="bestseller-card group">
            {product.badge && <span className="bestseller-card__badge">{product.badge}</span>}
            <button
              type="button"
              className="bestseller-card__heart"
              aria-label="Add to wishlist"
              onClick={(e) => e.preventDefault()}
            >
              <FaHeart />
            </button>

            <div className="bestseller-card__img">
              <img src={product.img} alt={product.name} className="max-h-full max-w-full object-contain" />
            </div>

            <h3 className="product-title uppercase mt-md">{product.name}</h3>

            <div className="flex gap-xs mt-sm text-[#f5a623]">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={12} />
              ))}
            </div>

            <p className="product-price mt-xs">{product.price}</p>
            {product.delivery && (
              <p className="text-small uppercase mt-xs">{product.delivery}</p>
            )}

            <button
              type="button"
              onClick={(e) => handleAddToCart(e, product)}
              className="bestseller-card__cart"
              aria-label="Add to cart"
            >
              <FaShoppingCart size={12} />
            </button>
          </Link>
        ))}
      </div>

      <div className="w-screen relative left-1/2 -translate-x-1/2 bg-primary py-lg px-md sm:px-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {features.map(({ Icon, line1, line2 }) => (
            <div key={line1} className="flex items-center gap-md">
              <Icon className="text-secondary shrink-0" size={28} />
              <div>
                <p className="text-small font-semibold text-secondary uppercase">{line1}</p>
                <p className="text-small font-semibold text-secondary uppercase">{line2}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellerBadge;
