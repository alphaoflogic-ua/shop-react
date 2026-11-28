function Hero() {
  return (
    <section className="grid bg-hero">
      <div className="col-start-1 row-start-1 relative justify-self-center w-full max-w-[1440px]">
        <img
          className="w-full"
          src="/images/hero/photo.jpg"
          alt="Man and woman in stylish jackets and glasses"
        />
        <img
          className="absolute top-[13%] right-[6%] w-[100px]"
          src="/images/hero/star.svg"
          alt=""
        />
        <img
          className="absolute top-[45%] left-[52%] w-[54px]"
          src="/images/hero/star.svg"
          alt=""
        />
      </div>

      <div className="max-w-page mx-auto px-gutter col-start-1 row-start-1 z-10 flex items-center w-full">
        <div className="max-w-[640px] py-xl">
          <h1 className="mb-md font-heading text-display leading-none uppercase">
            Find clothes that matches your style
          </h1>
          <p className="max-w-[36em] mb-lg text-text-muted">
            Browse through our diverse range of meticulously crafted garments, designed to bring out
            your individuality and cater to your sense of style.
          </p>
          <a
            className="inline-block py-xs px-xl rounded-pill bg-bg-dark text-on-dark"
            href="/category.html"
          >
            Shop Now
          </a>
          <ul className="flex gap-md mt-lg">
            <li className="not-first:pl-md not-first:border-l not-first:border-border">
              <span className="block text-subtitle font-bold leading-none">200+</span>
              <span className="block text-caption text-text-muted">International Brands</span>
            </li>
            <li className="not-first:pl-md not-first:border-l not-first:border-border">
              <span className="block text-subtitle font-bold leading-none">2,000+</span>
              <span className="block text-caption text-text-muted">High-Quality Products</span>
            </li>
            <li className="not-first:pl-md not-first:border-l not-first:border-border">
              <span className="block text-subtitle font-bold leading-none">30,000+</span>
              <span className="block text-caption text-text-muted">Happy Customers</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero