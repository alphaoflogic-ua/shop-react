const brands = [
  { src: "/images/brands/calvin-klein.svg", alt: "Calvin-Klein" },
  { src: "/images/brands/gucci.svg", alt: "Gucci" },
  { src: "/images/brands/prada.svg", alt: "Prada" },
  { src: "/images/brands/zara.svg", alt: "Zara" },
  { src: "/images/brands/versace.svg", alt: "Versace" },
];

function Brands() {
  return (
    <section className="py-lg bg-bg-dark">
      <ul className="max-w-page mx-auto px-gutter flex justify-between items-center">
        {brands.map((brand) => (
          <li key={brand.alt} className="flex items-center">
            <img src={brand.src} alt={brand.alt} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Brands;
