import React from "react";

function CartPage({
  cartItems,
  onRemove,
  updateQuantity,
  subtotal,
  discount,
  finalTotal,
  formatPrice,
  onCheckout,
}) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <p className="text-gray-600">{cartItems.length} item(s)</p>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border rounded p-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-contain"
                />
                <div className="flex-1">
                  <h3 className="font-medium line-clamp-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {formatPrice(item.price)}
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-2 py-1 rounded border"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 border rounded">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-2 py-1 rounded border"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="mt-3 px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-4 bg-white p-4 rounded shadow">
            <div>
              <p className="flex justify-between">
                Subtotal <span>{formatPrice(subtotal)}</span>
              </p>
              <p className="flex justify-between mt-2">
                Discount (10%) <span>- {formatPrice(discount)}</span>
              </p>
              <p className="flex justify-between font-semibold text-lg mt-4">
                Total <span>{formatPrice(finalTotal)}</span>
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={onCheckout}
                className="w-full px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default CartPage;
