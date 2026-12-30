import QuantityControl from "./QuantityControl";

function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  return (
    <li className="flex gap-4 py-5">
      <img
        src={item.photo}
        alt={item.title}
        className="h-31 w-31 rounded-xl object-cover"
      />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="text-xl font-bold">{item.title}</p>
          <div className="text-sm text-text-muted">
            {item.size && <p>Size: {item.size}</p>}
            {item.color && <p>Color: {item.color}</p>}
          </div>
        </div>
        <p className="text-2xl font-bold">${item.price}</p>
      </div>

      <div className="flex flex-col items-end justify-between">
        <button onClick={onRemove} aria-label="Delete">
          <img src="/images/cart/delete.svg" alt="" className="h-5 w-5" />
        </button>
        <QuantityControl
          value={item.quantity}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
        />
      </div>
    </li>
  );
}

export default CartItem;
