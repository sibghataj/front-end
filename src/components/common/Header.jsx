/**
 * Header.jsx — Big hero section on the HOME page only
 *
 * Folder: src/components/common/
 * Works together with: CategorySidebar, Navbar, Footer
 *
 * Desktop layout (3 columns):
 *   Left   → CategorySidebar (search, top picks, trust badges)
 *   Center → Dark "Mini Camera" hero + orange categories strip
 *   Right  → Navbar (icons + avatar)
 *
 * Mobile layout (stacks vertically):
 *   Search → Hero → Nav icons → Top picks & trust badges
 */
import CategorySidebar, { CategorySearch, CategoryExtras } from "./CategorySidebar";
import Navbar from "./Navbar";
import { FaHeart, FaPaperPlane, FaStar } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";

const categories = [
  "ART & CRAFT", "AUTOMOTIVE", "BABY", "BEAUTY",
  "BOY FASHION", "COMPUTER", "DEALS", "GIRL FASHION",
  "ELECTRONIC", "HOME KITCHEN", "MOVIE TV", "VIDEO GAME",
];

const Header = () => (
  <section className="header-layout">
    {/* LEFT — full sidebar on desktop */}
    <div className="header-layout__sidebar">
      <CategorySidebar />
    </div>

    {/* MOBILE — search bar appears above the hero */}
    <div className="header-layout__search lg:hidden">
      <CategorySearch />
    </div>

    {/* CENTER — dark hero banner with camera promo */}
    <div className="header-layout__hero hero-banner">
      <div className="hero-banner__bg" />

      <div className="hero-banner__body">
        <div className="hero-banner__text">
          <h1 className="hero-banner__title">Mini Camera</h1>
          <p className="hero-banner__desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <button type="button" className="hero-banner__cta">
            Shop Now
          </button>
        </div>

        <div className="hero-banner__lens">
          <div className="hero-banner__lens-disc" />
          <img
            src="https://pngimg.com/uploads/camera_lens/camera_lens_PNG44.png"
            alt="Camera lens"
            className="hero-banner__lens-img"
          />
        </div>

        <div className="hero-banner__footer">
          <div className="hero-stats">
            <div className="hero-stats__item"><FaHeart /><span>1.3K</span></div>
            <div className="hero-stats__item"><FaStar /><span>1.5K</span></div>
            <div className="hero-stats__item"><FaPaperPlane /><span>1.6K</span></div>
          </div>
        </div>
      </div>

      {/* Orange categories panel at the bottom of the hero */}
      <div className="category-notch">
        <div className="category-notch__wrap">
          <div className="category-panel">
            <h3 className="category-panel__title">Categories</h3>
            <div className="category-panel__grid">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`category-pill ${item === "AUTOMOTIVE" ? "category-pill--active" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-banner__notch">
          <button type="button" className="hero-banner__arrow" aria-label="Next slide">
            <BsArrowRight className="hero-banner__arrow-icon" />
          </button>
        </div>
      </div>
    </div>

    {/* RIGHT — vertical nav pill */}
    <div className="header-layout__nav">
      <Navbar />
    </div>

    {/* MOBILE — top picks and trust badges below the nav */}
    <div className="header-layout__extras lg:hidden">
      <CategoryExtras />
    </div>
  </section>
);

export default Header;
