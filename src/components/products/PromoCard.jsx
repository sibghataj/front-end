/**
 * PromoCard.jsx — White promo block (sofa / Xbox on home page)
 *
 * Layout: text + SHOP NOW on the left, product image on the right
 * Mobile: stacks vertically
 * Shop Now → navigates to /product/:slug
 */
import { Link } from "react-router-dom";

const PromoCard = ({ title, img, slug }) => (
  <div className="promo-card">
    <div className="flex-1 flex flex-col justify-center min-w-0 z-10">
      <h3 className="heading-md uppercase leading-snug">{title}</h3>
      <Link
        to={`/product/${slug}`}
        className="btn-primary mt-lg self-start uppercase"
      >
        Shop Now
      </Link>
    </div>
    {img && (
      <div className="promo-card__img-wrap">
        <img src={img} alt={title} className="max-h-full max-w-full object-contain" />
      </div>
    )}
  </div>
);

export default PromoCard;
