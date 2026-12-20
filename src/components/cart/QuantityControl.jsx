function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <div className="flex items-center gap-4 rounded-full bg-surface px-4 py-2">
      <button
        onClick={onDecrease}
        disabled={value === 1}
        className="disabled:opacity-40"
      >
        -
      </button>
      <span>{value}</span>
      <button onClick={onIncrease}>+</button>
    </div>
  );
}

export default QuantityControl;
