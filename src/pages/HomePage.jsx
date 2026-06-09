
import Header from "../components/common/Header";
import Products from "../components/products/Products";
import Footer from "../components/common/Footer";

const HomePage = () => (
  <div className="bg-background min-h-screen">
    {/* Wider container for the Figma-style hero header */}
    <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
      <Header />
    </div>

    {/* Product sections + footer */}
    <div className="page-container">
      <Products />
      <Footer />
    </div>
  </div>
);

export default HomePage;
