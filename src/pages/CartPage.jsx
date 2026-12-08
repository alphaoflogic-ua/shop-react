import { Link } from "react-router";
import { cartItems } from "../data/cart";
import { useState } from "react";

function CartPage() {
  const [items, setItems] = useState(cartItems);
  const [discountPercent, setDiscountPercent] = useState(20);
  function increaseQuantity(id) {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      }),
    );
  }

  function decreaseQuantity(id) {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      }),
    );
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  const subtotal = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const discount = Math.round((subtotal * discountPercent) / 100);
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  const [promoCode, setPromoCode] = useState("");

  function applyPromo() {
    const code = promoCode.trim().toUpperCase();
    if (code === "SHOP30") {
      setDiscountPercent(30);
      setPromoError(false);
    } else if (code === "SHOP50") {
      setDiscountPercent(50);
      setPromoError(false);
    } else {
      setPromoError(true);
    }
  }

  const [promoError, setPromoError] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    applyPromo();
  }

  return (
    <div className="mx-auto max-w-[1040px]">
      <p className="mt-6 text-black/60">
        <Link to="/">Home</Link> &gt; <span className="text-black">Cart</span>
      </p>
      <h1 className="my-6 text-[40px] font-black uppercase">YOUR CART</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex gap-5">
          <ul className="flex-1 divide-y divide-black/10 rounded-2xl border border-black/10 px-6">
            {items.map((item) => (
              <li className="flex gap-4 py-5" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-31 w-31 rounded-xl object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xl font-bold">{item.name}</p>
                    <div className="text-sm text-black/60">
                      <p>Size: {item.size}</p>
                      <p>Color: {item.color}</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold">${item.price}</p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Delete"
                  >
                    <img
                      src="/images/cart/delete.svg"
                      alt=""
                      className="h-5 w-5"
                    />
                  </button>
                  <div className="flex items-center gap-4 rounded-full bg-[#F0F0F0] px-4 py-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity === 1}
                      className="disabled:opacity-40"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="w-96 self-start rounded-2xl border border-black/10 p-6">
            <h2 className="text-2xl font-bold">Order Summary</h2>
            <div className="mt-6 flex flex-col gap-5 text-xl">
              <div className="flex justify-between">
                <span className="text-black/60">Subtotal</span>
                <span className="font-bold">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">
                  Discount (-{discountPercent}%)
                </span>
                <span className="font-bold text-red-500">-${discount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Delivery Fee</span>
                <span className="font-bold">${deliveryFee}</span>
              </div>
              <hr className="border-black/10" />
              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-2xl font-bold">${total}</span>
              </div>
            </div>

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
                  onChange={(event) => setPromoCode(event.target.value)}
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

            <button className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-black py-4 text-white">
              Go to Checkout
              <img src="/images/cart/arrow.svg" alt="" className="h-5 w-5" />
            </button> 
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
