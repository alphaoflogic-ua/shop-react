export const DELIVERY_FEE = 15;

export function getCartTotals(cart, discountPercent) {
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discount + DELIVERY_FEE;

  return { subtotal, discount, total };
}
