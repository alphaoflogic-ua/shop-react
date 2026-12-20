import { useState } from "react";
import { promoCodes } from "../../data/promoCodes";

function PromoCodeForm({ onApply }) {
  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const code = promoCode.trim().toUpperCase();
    const percent = promoCodes[code];

    if (percent === undefined) {
      setPromoError(true);
      return;
    }

    onApply(percent);
    setPromoError(false);
  }

  function handleChange(event) {
    setPromoCode(event.target.value);
    setPromoError(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
        <div className="relative min-w-0 flex-1">
          <img
            src="/images/cart/tag.svg"
            alt=""
            className="absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2"
          />
          <input
            placeholder="Add promo code"
            value={promoCode}
            onChange={handleChange}
            className="w-full rounded-full bg-[#F0F0F0] py-3 pr-5 pl-12 outline-none"
          />
        </div>
        <button className="rounded-full bg-black px-8 py-3 text-white">
          Apply
        </button>
      </form>
      {promoError ? (
        <p className="mt-2 text-sm text-red-500">Promo code not found</p>
      ) : null}
    </>
  );
}

export default PromoCodeForm;
