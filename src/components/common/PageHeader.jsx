/**
 * PageHeader.jsx — Slim top bar for inner pages (not the home hero)
 *
 * Folder: src/components/common/
 * Typography: text-small (back link), product-title (brand), spacing tokens
 */
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeft, FaShoppingCart, FaUser } from "react-icons/fa";
import { selectCartCount } from "../../store/cartSlice";

const PageHeader = () => {
  const count = useSelector(selectCartCount);

  return (
    <header className="flex items-center justify-between py-md mb-md">
      <Link
        to="/"
        className="flex items-center gap-sm text-small text-textSecondary hover:text-primary transition-all duration-200"
      >
        <FaArrowLeft size={14} />
        <span className="hidden sm:inline">Back to Home</span>
        <span className="sm:hidden">Back</span>
      </Link>

      <Link to="/" className="flex items-center gap-sm">
        <div className="bg-primary h-9 w-9 rounded-full flex items-center justify-center text-white product-price text-base">
          N
        </div>
        <span className="product-title">Nexora</span>
      </Link>

      <div className="flex items-center gap-sm">
        <Link to="/profile" className="p-sm text-textPrimary hover:text-primary transition-all duration-200" aria-label="My profile">
          <FaUser size={18} />
        </Link>
        <Link to="/cart" className="relative p-sm text-textPrimary hover:text-primary transition-all duration-200" aria-label="Cart">
          <FaShoppingCart size={20} />
          {count > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-small w-5 h-5 rounded-full flex items-center justify-center font-semibold">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default PageHeader;
