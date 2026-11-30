function Header() {
  return (
    <header className="flex items-center gap-lg py-6">
      <a className="font-heading text-logo text-text" href="/index.html">
        SHOP.CO
      </a>

      <nav>
        <ul className="flex gap-md">
          <li>
            <a
              className="flex items-center gap-sm text-text"
              href="/category.html"
            >
              Shop
              <img src="/images/header/arrow.svg" alt="Відкрити розділ Shop" />
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-sm text-text"
              href="/category.html"
            >
              On Sale
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-sm text-text"
              href="/category.html"
            >
              New Arrivals
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-sm text-text"
              href="/category.html"
            >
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
        <a className="cursor-pointer" href="/cart.html">
          <img
            className="size-icon"
            src="/images/header/cart.svg"
            alt="Кошик"
          />
        </a>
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
