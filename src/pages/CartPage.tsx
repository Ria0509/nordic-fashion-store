import { useCartStore } from "../store/cartStore";

const CartPage = () => {
  const {
    items,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    getTotalPrice,
  } = useCartStore();

  const total = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-10">
      <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl bg-white p-4 shadow"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.thumbnail}
                className="h-20 w-20 rounded-lg object-cover"
              />

              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm text-slate-500">
                  ${item.price}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQty(item.id)}
                className="rounded bg-slate-200 px-3"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQty(item.id)}
                className="rounded bg-slate-200 px-3"
              >
                +
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-4 text-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t pt-6">
        <button
          onClick={clearCart}
          className="text-sm text-red-500"
        >
          Clear Cart
        </button>

        <div className="text-xl font-bold">
          Total: ${total.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default CartPage;