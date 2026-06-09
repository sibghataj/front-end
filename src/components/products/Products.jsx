/**
 * Products.jsx — All product sections on the home page
 *
 * Folder: src/components/products/
 * Used by: pages/HomePage.jsx
 *
 * Order of sections (matches Figma):
 *   1. Beauty circle row
 *   2. Sofa + Xbox promo cards
 *   3. Xbox dark hero banner
 *   4. Bestseller cards + orange feature bar
 */
import BeautyCircleGrid from "./BeautyCircleGrid";
import PromoCard from "./PromoCard";
import ProductBanner from "./ProductBanner";
import BestsellerBadge from "./BestsellerBadge";
import { beautyProducts } from "../../data/products";

const Products = () => (
  <section className="py-xl lg:py-2xl">
    <BeautyCircleGrid products={beautyProducts} />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-2xl">
      <PromoCard
        title="1 Seat Comfort in Every Seat"
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGHTba4Pm_7p6MSySKJ7uU7b_atzKvRoyjDQ&s"
        slug="vl-ladies-hand-bag"
      />
      <PromoCard
        title="Xbox Joystick Thrustmaster"
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp-udZgaSGVDq5-x3Q4CXywpBpsbtmSbBeEQ&s"
        slug="playsation-5-joystick"
      />
    </div>

    <ProductBanner />
    <BestsellerBadge />
  </section>
);

export default Products;
