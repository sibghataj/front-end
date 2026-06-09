/**
 * BeautyCircleGrid.jsx — Circular product row ("Best Sellers in Beauty")
 *
 * Mobile: horizontal scroll
 * Desktop: centered row of white circles
 */
import { Link } from "react-router-dom";

const BeautyCircleGrid = ({ products }) => (
  <section className="section-gap">
    <h2 className="heading-md text-center uppercase mb-xl px-md">
      Best Sellers in Beauty &amp; Personal Care
    </h2>

    <div className="flex gap-lg overflow-x-auto pb-md px-md sm:px-0 sm:justify-center sm:flex-wrap lg:flex-nowrap scrollbar-hide">
      {products.map((product) => (
        <Link
          key={product.slug}
          to={`/product/${product.slug}`}
          className="flex flex-col items-center shrink-0 w-[100px] sm:w-[120px] lg:w-[140px] group"
        >
          <div className="beauty-circle">
            <img
              src={product.img}
              alt={product.name}
              className="w-[70%] h-[70%] object-contain group-hover:scale-105 transition-transform duration-card"
            />
          </div>
          <p className="product-title text-center mt-md uppercase">
            {product.name}
          </p>
        </Link>
      ))}
    </div>
  </section>
);

export default BeautyCircleGrid;
