import PromoBar from "./components/PromoBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import ProductList from "./components/ProductList";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <PromoBar />
      <div className="max-w-page mx-auto px-gutter">
        <Header />
      </div>
      <Hero />
      <Brands />
      <div className="max-w-page mx-auto px-gutter">
        <ProductList heading="New Arrivals" group="new" />
        <hr />
        <ProductList heading="Top Selling" group="top" />
      </div>
      <div className="relative z-10 max-w-page mx-auto px-gutter mb-[calc(var(--spacing-newsletter-overlap)*-1)]">
        <Newsletter />
      </div>
      <Footer />
    </>
  );
}

export default App;
