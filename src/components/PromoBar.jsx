import { useState } from "react";

function PromoBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="py-sm bg-bg-dark text-on-dark">
      <div className="max-w-page mx-auto px-gutter relative flex justify-center items-center">
        <p className="text-caption">
          Sign up and get 20% off to your first order.{" "}
          <a className="underline" href="#">
            Sign Up Now
          </a>
        </p>
        <button
          className="absolute right-gutter top-1/2 -translate-y-1/2 cursor-pointer"
          type="button"
          aria-label="Close"
          onClick={() => setIsOpen(false)}
        >
          <img
            className="size-icon-md"
            src="/images/promo-bar/close.svg"
            alt=""
          />
        </button>
      </div>
    </div>
  );
}

export default PromoBar;
