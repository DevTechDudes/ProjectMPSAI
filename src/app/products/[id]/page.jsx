"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const dummyProducts = [
  {
    id: "1",
    title: "Flower Pot",
    price: 50,
    description: "Powerful and colourfull Flowerpot for sky-high celebrations.",
    image: "/Products/sparklers.jpg",
  },
  {
    id: "2",
    title: "Rocket Crackers",
    price: 120,
    description: "Powerful and colourfull rockets for sky-high celebrations.",
    image: "/Products/100wala.jpg",
  },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = dummyProducts.find((item) => item.id === id);
    setProduct(found);
  }, [id]);

  if (!product) {
    return <div className="text-center text-gray-600 py-10">Product not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row gap-8">
      {/* Image section */}
      <div className="flex-1">
        <img
          src={product.image}
          alt={product.title}
          className="w-full max-w-md mx-auto rounded shadow-lg object-cover"
        />
      </div>

      {/* Details section */}
      <div className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold text-orange-700">{product.title}</h1>
        <p className="text-xl font-semibold text-gray-800">₹{product.price}</p>
        <p className="text-gray-600">{product.description}</p>

        <button className="mt-4 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
