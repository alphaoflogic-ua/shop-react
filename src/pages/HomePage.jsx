import Hero from "../components/Hero"; 
import Brands from "../components/Brands";
import ProductList from "../components/ProductList";

function HomePage() {
    return (
        <>
        <Hero />
      <Brands />
      <div className="max-w-page mx-auto px-gutter">
        <ProductList heading="New Arrivals" group="new" />
        <hr />
        <ProductList heading="Top Selling" group="top" />
      </div>
        </>
    )
}

export default HomePage;