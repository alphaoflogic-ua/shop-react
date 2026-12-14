import { Link } from "react-router";
import { useCart } from "../context/useCart";

function Header() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="flex items-center gap-lg py-6">
      <Link className="font-heading text-logo text-text" to="/">
        SHOP.CO
      </Link>

      <nav>
        <ul className="flex gap-md">
          <li>
            <a className="flex items-center gap-sm text-text" href="#">
              Shop
              <img src="/images/header/arrow.svg" alt="Відкрити розділ Shop" />
            </a>
          </li>
          <li>
            <a className="flex items-center gap-sm text-text" href="#">
              On Sale
            </a>
          </li>
          <li>
            <a className="flex items-center gap-sm text-text" href="#">
              New Arrivals
            </a>
          </li>
          <li>
            <a className="flex items-center gap-sm text-text" href="#">
              Brands
            </a>
          </li>
        </ul>
      </nav>
      <div className="flex items-center flex-1 bg-surface rounded-pill py-sm px-md">
        <img
          className="size-icon"
          src="/images/header/search.svg"
          alt="Пошук"
        />
        <input
          className="flex-1 placeholder:text-text-muted"
          type="search"
          placeholder="Search for products..."
          aria-label="Пошук товарів"
        />
      </div>
      <div className="flex items-center gap-md">
        <Link to="/cart" className="relative cursor-pointer">
          <img
            className="size-icon"
            src="/images/header/cart.svg"
            alt="Кошик"
          />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center size-4 rounded-full bg-black text-white text-xs">
              {totalItems}
            </span>
          )}
        </Link>
        <button className="cursor-pointer" type="button">
          <img
            className="size-icon"
            src="/images/header/profile.svg"
            alt="Профіль"
          />
        </button>
      </div>
    </header>
  );
}

export default Header;
