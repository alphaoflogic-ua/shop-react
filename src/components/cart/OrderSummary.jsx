import { DELIVERY_FEE } from "../../utils/cart";
import PromoCodeForm from "./PromoCodeForm";

function OrderSummary({
  subtotal,
  discount,
  discountPercent,
  total,
  onApplyPromo,
}) {
  return (
    <div className="w-96 self-start rounded-2xl border border-black/10 p-6">
      <h2 className="text-2xl font-bold">Order Summary</h2>
      <div className="mt-6 flex flex-col gap-5 text-xl">
        <div className="flex justify-between">
          <span className="text-black/60">Subtotal</span>
          <span className="font-bold">${subtotal}</span>
        </div>
        {discountPercent > 0 && (
          <div className="flex justify-between">
            <span className="text-black/60">
              Discount (-{discountPercent}%)
            </span>
            <span className="font-bold text-red-500">-${discount}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-black/60">Delivery Fee</span>
          <span className="font-bold">${DELIVERY_FEE}</span>
        </div>
        <hr className="border-black/10" />
        <div className="flex justify-between">
          <span>Total</span>
          <span className="text-2xl font-bold">${total}</span>
        </div>
      </div>

      <PromoCodeForm onApply={onApplyPromo} />

      <button
        type="button"
        disabled
        className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-black py-4 text-white"
      >
        Go to Checkout
        <img src="/images/cart/arrow.svg" alt="" className="h-5 w-5" />
      </button>
    </div>
  );
}

export default OrderSummary;
