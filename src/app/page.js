import ProductCard from "./components/ProductCard";
import Link from "next/link";

export default function Home() {
  const dummyProducts = [
    { id: 1, title: 'Flower Pot', image: '/Products/sparklers.jpg', price: 50 },
    { id: 2, title: 'Rocket Crackers', image: '/Products/100wala.jpg', price: 120 },
    { id: 3, title: 'Sparklers', image: '/Products/flowerpots.jpg', price: 30 },
  ];

  const categories = [
    { id: 1, name: 'Flowerpots', image: '/Categories/flowerpot.png' },
    { id: 2, name: 'Sparklers', image: '/Categories/sparklers.png' },
    { id: 3, name: 'Rockets', image: '/Categories/rockets.png' },
    { id: 4, name: '100wala', image: '/Categories/100wala.png' },
    { id: 5, name: 'GroundChakkar', image: '/Categories/ground.png' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 py-6 px-4 sm:px-6 md:px-8 xl:px-12">
      
      {/* Welcome & Cart */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Hello, <span className="font-extrabold text-orange-600">Welcome</span>
        </h2>
        <Link href="/cart">
          <div className="relative p-2 rounded-full bg-white shadow-md hover:scale-105 transition">
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 7h11l-1.5-7M7 13H5.4M16 21a1 1 0 100-2 1 1 0 000 2zM8 21a1 1 0 100-2 1 1 0 000 2z"/>
            </svg>
          </div>
        </Link>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-700 ">Categories</h3>
          <Link href="/categories" className="text-sm text-orange-600 font-medium hover:underline">View All →</Link>
        </div>
        <div className="flex space-x-5 overflow-x-auto no-scrollbar ">
          {categories.map((cat) => (
           <Link key={cat.id} href={`/categories/${cat.id}`}>
  <div className="flex flex-col items-center min-w-[70px] cursor-pointer hover:scale-105 transition-transform">
    <div className="relative w-16 h-16 mt-3">
      {/* Gradient Glow Ring */}
      <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-orange-400 via-red-500 to-yellow-400 shadow-[0_0_10px_rgba(255,115,0,0.7)]">
        <div className="w-full h-full rounded-full bg-white"></div> {/* Inner White Circle (Mask) */}
      </div>

      {/* Image Circle Overlay */}
      <img
        src={cat.image}
        alt={cat.name}
        className="absolute inset-[2px] w-[calc(100%-4px)] h-[calc(100%-4px)] rounded-full object-cover"
      />
    </div>
    <span className="mt-2 text-xs font-semibold text-gray-700">{cat.name}</span>
  </div>
</Link>

          ))}
        </div>
      </div>

      {/* Big Sale Banner */}
      <div className="mb-10">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-5 flex items-center justify-between text-white shadow-lg">
          <div>
            <h4 className="text-2xl font-extrabold">Big Sale 🎉</h4>
            <p className="text-sm opacity-90">Up to 50% Discount on Crackers</p>
          </div>
          <img src="/bigsale.png" alt="Big Sale" className="w-20 h-20 object-contain drop-shadow-xl" />
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-700">Featured</h3>
          <Link href="/products" className="text-sm text-orange-600 font-medium hover:underline">View All →</Link>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {dummyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
            
          ))}
        </div>
      </div>
    </div>
  );
}


