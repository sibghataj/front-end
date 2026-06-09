/**
 * ProductDetailPage.jsx — Single product view (route: /product/:slug)
 *
 * Uses PageHeader (not the big home Header).
 * Looks up product by URL slug in data/products.js.
 */
import { useParams, Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import ProductDetail from "../components/products/ProductDetail";
import Footer from "../components/common/Footer";
import { getProductBySlug } from "../data/products";

const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="bg-background min-h-screen">
        <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
          <PageHeader />
        </div>
        <div className="page-container py-2xl text-center">
          <h1 className="heading-md mb-md">Product not found</h1>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
        <PageHeader />
      </div>
      <div className="page-container py-xl">
        <ProductDetail product={product} />
        <Footer />
      </div>
    </div>
  );
};

export default ProductDetailPage;
