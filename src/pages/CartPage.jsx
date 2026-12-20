import { Link } from "react-router";
import { useState } from "react";
import { useCart } from "../context/useCart";
import { getCartTotals } from "../utils/cart";
import CartItem from "../components/cart/CartItem";
import OrderSummary from "../components/cart/OrderSummary";

function CartPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeItem } = useCart();
  const [discountPercent, setDiscountPercent] = useState(0);

  const { subtotal, discount, total } = getCartTotals(cart, discountPercent);

  return (
    <div className="mx-auto max-w-page px-gutter">
      <p className="mt-6 text-text-muted">
        <Link to="/">Home</Link> &gt; <span className="text-black">Cart</span>
      </p>
      <h1 className="my-6 text-[40px] font-black uppercase">YOUR CART</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex gap-5">
          <ul className="flex-1 divide-y divide-border rounded-2xl border border-border px-6">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onDecrease={() => decreaseQuantity(item.id)}
                onIncrease={() => increaseQuantity(item.id)}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </ul>

          <OrderSummary
            subtotal={subtotal}
            discount={discount}
            discountPercent={discountPercent}
            total={total}
            onApplyPromo={setDiscountPercent}
          />
        </div>
      )}
    </div>
  );
}

export default CartPage;
