"use client";

import { useCart } from "../../context/CartContext";

import Link from "next/link";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, total, clearCart } = useCart();

  if (cartItems.length === 0)
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold">Your cart is empty 🛒</h2>
        <Link href="/" className="text-orange-500 hover:underline">Go back to shop</Link>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-orange-50 p-4 rounded shadow"
          >
            <div className="flex gap-4 items-center">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p>₹{item.price}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2 bg-red-400 text-white rounded"
                  >-</button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 bg-green-500 text-white rounded"
                  >+</button>
                </div>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600 font-semibold"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 text-right space-y-2">
        <p className="text-xl font-bold">Total: ₹{total}</p>
        <button
          onClick={clearCart}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Clear Cart
        </button>
        <button className="ml-4 bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700">
          Checkout
        </button>
      </div>
    </div>
  );
}
