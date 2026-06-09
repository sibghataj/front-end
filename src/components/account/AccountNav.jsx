/**
 * AccountNav.jsx — Sidebar (desktop) / horizontal pills (mobile)
 *
 * Folder: src/components/account/
 * Active link highlights based on current URL
 */
import { Link, useLocation } from "react-router-dom";
import { FaUser, FaBoxOpen, FaHeart, FaCog } from "react-icons/fa";

const links = [
  { to: "/profile", label: "My Profile", Icon: FaUser },
  { to: "/orders", label: "Order History", Icon: FaBoxOpen },
  { to: "/profile", label: "Wishlist", Icon: FaHeart, disabled: true },
  { to: "/profile", label: "Settings", Icon: FaCog, disabled: true },
];

const AccountNav = () => {
  const { pathname } = useLocation();

  return (
    <nav className="account-nav" aria-label="Account navigation">
      <ul className="account-nav__list">
        {links.map(({ to, label, Icon, disabled }) => {
          const active = pathname === to && !disabled;
          const className = `account-nav__link ${active ? "account-nav__link--active" : ""}`;

          if (disabled) {
            return (
              <li key={label}>
                <span className={`${className} opacity-50 cursor-not-allowed`}>
                  <Icon size={16} />
                  {label}
                </span>
              </li>
            );
          }

          return (
            <li key={label}>
              <Link to={to} className={className}>
                <Icon size={16} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default AccountNav;
