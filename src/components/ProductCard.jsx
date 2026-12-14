import { useCart } from "../context/useCart";
import { Link } from "react-router";

function ProductCard({ id, title, photo, price, rating, oldPrice, discount }) {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col gap-sm">
      <Link className="flex flex-col gap-sm" to="/">
        <img
          className="w-full object-cover rounded-md bg-product-bg aspect-square"
          src={photo}
          alt={title}
        />
        <h3 className="mb-sm text-product-title">{title}</h3>
        <div className="flex items-center gap-sm text-caption">
          <span
            className="h-icon-md w-[calc(var(--spacing-icon-md)*5)] bg-[linear-gradient(90deg,var(--color-rating)_calc(var(--rating)/5*100%),var(--color-border)_0)] mask-[url('/images/product-card/star.svg')] mask-repeat-x mask-size-[var(--spacing-icon-md)_var(--spacing-icon-md)]"
            style={{ "--rating": rating }}
          ></span>
          <span>{rating.toFixed(1)}/5</span>
        </div>
        <div className="flex items-center gap-sm text-price font-bold">
          <span>${price}</span>
          {oldPrice && <del className="text-text-muted">${oldPrice}</del>}
          {discount && (
            <span className="py-sm px-xs rounded-pill bg-discount-bg text-discount text-caption font-medium">
              -{discount}%
            </span>
          )}
        </div>
      </Link>
      <button
        onClick={() => addToCart({ id, title, photo, price })}
        className="w-full py-sm rounded-pill border border-border text-text font-medium cursor-pointer transition-colors hover:bg-surface"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
