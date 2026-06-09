/**
 * Navbar.jsx — Vertical icon menu on the right of the home header
 *
 * Folder: src/components/common/
 *
 * Desktop: orange logo on top, white pill with icons, avatar at bottom
 * Mobile:  horizontal icon row + cart badge
 */
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaHome, FaShoppingCart } from "react-icons/fa";
import { FaRegUser, FaRegBell, FaRegHeart } from "react-icons/fa6";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { selectCartCount } from "../../store/cartSlice";

const Navbar = () => {
  const count = useSelector(selectCartCount);
  const { pathname } = useLocation();

  const mainNavItems = [
    { to: "/", Icon: FaHome, label: "Home", active: pathname === "/" },
    { to: "/profile", Icon: FaRegUser, label: "Profile", active: pathname === "/profile" },
    { Icon: HiOutlineMagnifyingGlass, label: "Search" },
    { Icon: FaRegHeart, label: "Wishlist" },
    { Icon: FaRegBell, label: "Notifications" },
  ];

  return (
    <>
      <Link to="/" className="header-nav-logo hidden lg:flex" aria-label="Nexora home">
        a
      </Link>

      <div className="header-nav-pill flex-1 lg:flex-none lg:flex-col lg:min-h-[520px] lg:justify-between w-full lg:w-auto max-w-full">
        <div className="flex lg:flex-col items-center gap-xs w-full justify-around lg:justify-start">
          {mainNavItems.map(({ to, Icon, label, active }) =>
            to ? (
              <Link
                key={label}
                to={to}
                className={`header-nav-btn ${active ? "header-nav-btn--active" : ""}`}
                aria-label={label}
              >
                <Icon size={18} />
              </Link>
            ) : (
              <button key={label} type="button" className="header-nav-btn" aria-label={label}>
                <Icon size={18} />
              </button>
            )
          )}

          {/* Cart — mobile only (other pages use PageHeader) */}
          <Link
            to="/cart"
            className={`header-nav-btn lg:hidden relative ${pathname === "/cart" ? "header-nav-btn--active" : ""}`}
            aria-label="Cart"
          >
            <FaShoppingCart size={18} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </Link>
        </div>

        <div className="hidden lg:flex flex-col items-center">
          <div className="header-nav-divider" />
          <Link to="/profile" aria-label="My profile">
            <img
              src="https://i.pravatar.cc/100?img=5"
              alt="User"
              className="header-nav-avatar"
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
