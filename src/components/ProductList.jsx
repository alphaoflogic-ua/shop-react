import ProductCard from "./ProductCard";
import { products } from "../data/products";
import { Link } from "react-router";

function ProductList({ heading, group }) {
  const newProducts = products.filter((product) => product.group === group);

  return (
    <section className="py-xl">
      <h2 className="mb-2xl font-heading text-title leading-none text-center uppercase">
        {heading}
      </h2>
      <div className="grid grid-cols-4 gap-md">
        {newProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <Link
        className="block w-fit mx-auto mt-lg py-xs px-2xl border border-border rounded-pill text-text"
        href="/category.html"
      >
        View All
      </Link>
    </section>
  );
}

export default ProductList;
