"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(0);

  const handleAddToCart = () => {
    setQuantity(1);
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    } else {
      setQuantity(0);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-3 flex flex-col justify-between h-[280px] sm:h-[300px]">
      <div>
        <Link href={`/products/${product.id}`}>
          <div className="w-full h-36 md:h-40 mb-2 overflow-hidden rounded-md">
            <Image
              src={product.image}
              alt={product.title}
              width={500}
              height={300}
              className="w-full h-full object-cover cursor-pointer"
              onError={(e) => {
                e.target.src = "/fallback.jpg";
              }}
            />
          </div>
        </Link>

        <h4 className="text-sm font-medium mb-1">{product.title}</h4>
        <p className="text-orange-600 font-bold text-sm mb-2">₹ {product.price}</p>
      </div>

      {/* Bottom Section: Add to Cart / Quantity */}
      {quantity === 0 ? (
        <button
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-1.5 rounded-md font-semibold hover:opacity-90 transition-all text-sm"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex items-center justify-between bg-orange-100 p-2 rounded-md">
          <button
            onClick={decreaseQty}
            className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-sm"
          >
            –
          </button>
          <span className="text-base font-semibold">{quantity}</span>
          <button
            onClick={increaseQty}
            className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 text-sm"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
