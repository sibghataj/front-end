/**
 * CategorySidebar.jsx — Left column on the home page header
 *
 * Spec: 240px width · sticky · border-r (see .category-sidebar in index.css)
 */
import { FaSearch, FaShoppingCart, FaShieldAlt } from "react-icons/fa";
import { HiOutlineViewGrid } from "react-icons/hi";
import { MdOutlineReplay } from "react-icons/md";
import { BsBarChartFill } from "react-icons/bs";

const topPicks = [
  {
    name: "SONY MINI SPEAKER",
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop",
    overlay: false,
  },
  {
    name: "INSTAX CAMERA",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=200&fit=crop",
    overlay: true,
  },
];

const services = [
  { Icon: HiOutlineViewGrid, title: "International Shipping", sub: "Lorem ipsum dolor sit amet" },
  { Icon: MdOutlineReplay, title: "40 Days Return", sub: "Lorem ipsum dolor sit amet" },
  { Icon: FaShieldAlt, title: "Secure Payments", sub: "Lorem ipsum dolor sit amet" },
];

export const CategorySearch = () => (
  <div className="header-search">
    <input type="text" placeholder="SEARCH HERE" className="header-search-input" />
    <button type="button" className="header-search-btn" aria-label="Search">
      <FaSearch size={14} />
    </button>
  </div>
);

export const CategoryExtras = () => (
  <div className="flex flex-col gap-lg">
    <div className="bg-surface rounded-card p-md shadow-sm border border-border">
      <div className="flex items-center gap-sm mb-md">
        <h3 className="text-small font-semibold text-textPrimary uppercase tracking-wide">Top Pick</h3>
        <BsBarChartFill className="text-primary" size={14} />
      </div>
      <div className="space-y-md">
        {topPicks.map((item) =>
          item.overlay ? (
            <div key={item.name} className="relative rounded-card overflow-hidden h-24 sm:h-28">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center px-md">
                <h4 className="text-small font-semibold text-white uppercase">{item.name}</h4>
              </div>
              <button type="button" className="absolute bottom-sm right-sm bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary-hover transition-all duration-200">
                <FaShoppingCart size={11} />
              </button>
            </div>
          ) : (
            <div key={item.name} className="relative flex items-center gap-md rounded-card bg-background p-sm pr-12 min-h-[88px]">
              <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-card shrink-0" />
              <h4 className="text-small font-semibold text-textPrimary uppercase leading-tight">{item.name}</h4>
              <button type="button" className="absolute bottom-sm right-sm bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary-hover transition-all duration-200">
                <FaShoppingCart size={11} />
              </button>
            </div>
          )
        )}
      </div>
    </div>

    <div className="bg-surface rounded-card p-md shadow-sm border border-border space-y-md">
      {services.map(({ Icon, title, sub }) => (
        <div key={title} className="service-row">
          <Icon className="service-row__icon" size={18} />
          <div>
            <p className="service-row__title uppercase">{title}</p>
            <p className="service-row__sub">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CategorySidebar = () => (
  <aside className="category-sidebar hidden lg:flex flex-col gap-lg">
    <CategorySearch />
    <CategoryExtras />
  </aside>
);

export default CategorySidebar;
