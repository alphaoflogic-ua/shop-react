import { Link } from "react-router";

const columns = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  {
    title: "Help",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "Resources",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

const payments = [
  { src: "/images/footer/visa.svg", alt: "Visa" },
  { src: "/images/footer/mastercard.svg", alt: "Mastercard" },
  { src: "/images/footer/paypal.svg", alt: "PayPal" },
  { src: "/images/footer/apple-pay.svg", alt: "Apple Pay" },
  { src: "/images/footer/google-pay.svg", alt: "Google Pay" },
];

const socials = [
  { label: "Twitter", src: "/images/footer/twitter.svg" },
  { label: "Facebook", src: "/images/footer/facebook.svg" },
  { label: "Instagram", src: "/images/footer/instagram.svg" },
  { label: "GitHub", src: "/images/footer/github.svg" },
];

function Footer() {
  return (
    <footer className="pt-[calc(var(--spacing-xl)+var(--spacing-newsletter-overlap))] pb-lg bg-surface">
      <div className="max-w-page mx-auto px-gutter">
        <div className="flex gap-xl">
          <div className="flex-1">
            <Link to="/" className="font-heading text-logo text-text">
              SHOP.CO
            </Link>
            <p className="text-text-muted text-caption">
              We have clothes that suits your style and which you’re proud to
              wear. From women to men.
            </p>
            <ul className="flex gap-md">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href="#" aria-label={social.label}>
                    <img src={social.src} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-md text-body font-medium tracking-wide uppercase">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-md">
                {column.links.map((link) => (
                  <li key={link}>
                    <a className="text-text-muted" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="mt-xl mb-md border-t border-border" />

        <div className="flex justify-between items-center">
          <p className="text-text-muted text-caption">
            Shop.co © 2000-2023, All Rights Reserved
          </p>
          <ul className="flex gap-md">
            {payments.map((payment) => (
              <li key={payment.alt}>
                <img src={payment.src} alt={payment.alt} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
