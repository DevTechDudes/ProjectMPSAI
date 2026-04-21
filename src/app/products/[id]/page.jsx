"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useContext } from "react";
import { useWishlist } from "../../../context/WishlistContext";
import { SettingsContext } from "../../../context/SettingsContext";

const dummyProducts = [
  {
    id: "1",
    title: "Flower Pot",
    price: 50,
    originalPrice: 65,
    description: "Beautiful ceramic flower pot with drainage hole. Perfect for indoor plants.",
    detailedDescription: "This elegant ceramic flower pot features a modern design with a glossy finish. It includes a drainage hole to prevent overwatering and comes with a matching saucer. The pot is suitable for all types of plants and adds a touch of sophistication to any room.",
    image: "/Products/flowerpots.jpg",
    images: [
      "/Products/flowerpots.jpg",
      "/Products/flowerpots.jpg",
      "/Products/flowerpots.jpg"
    ],
    category: "Home & Garden",
    stock: 15,
    rating: 4.5,
    reviews: 128,
    specifications: {
      Material: "Ceramic",
      Dimensions: "20cm x 20cm x 15cm",
      Weight: "1.2kg",
      Color: "White with grey patterns",
      Capacity: "2.5 liters"
    },
    features: [
      "Drainage hole included",
      "Comes with matching saucer",
      "Easy to clean",
      "Suitable for indoor and outdoor use"
    ],
    deliveryInfo: {
      freeDelivery: true,
      deliveryTime: "2-3 business days",
      returnPolicy: "30 days return policy"
    }
  },
  {
    id: "2",
    title: "Rocket Crackers",
    price: 120,
    originalPrice: 150,
    description: "Powerful and colorful rockets for sky-high celebrations.",
    detailedDescription: "These premium rocket crackers provide spectacular aerial displays with brilliant colors and patterns. Each rocket is carefully crafted for maximum height and explosion diameter. Perfect for festivals, weddings, and special celebrations.",
    image: "/Products/rockets.jpg",
    images: [
      "/Products/rockets.jpg",
      "/Products/rockets.jpg",
      "/Products/rockets.jpg"
    ],
    category: "Fireworks",
    stock: 42,
    rating: 4.2,
    reviews: 86,
    specifications: {
      Type: "Aerial Rocket",
      "Pack Quantity": "10 rockets per pack",
      "Explosion Diameter": "Approx. 30 meters",
      "Flight Height": "Approx. 100 meters",
      "Fuse Time": "4-5 seconds"
    },
    features: [
      "Multi-color explosion",
      "Loud report effect",
      "Consistent performance",
      "Safety fuse included"
    ],
    deliveryInfo: {
      freeDelivery: false,
      deliveryCharge: 30,
      deliveryTime: "1-2 business days",
      returnPolicy: "Non-returnable due to safety reasons"
    },
    safetyWarning: "Use with caution. Keep away from children and flammable materials. Follow local regulations."
  }
];

const reviews = [
  {
    id: 1,
    productId: "1",
    user: "Rajesh Kumar",
    rating: 5,
    date: "2023-10-15",
    title: "Excellent quality",
    comment: "The pot is even more beautiful in person. My plants look great in it!",
    verified: true
  },
  {
    id: 2,
    productId: "1",
    user: "Priya S",
    rating: 4,
    date: "2023-10-10",
    title: "Good product",
    comment: "Nice pot but slightly smaller than I expected. Otherwise good quality.",
    verified: true
  },
  {
    id: 3,
    productId: "2",
    user: "Vikram J",
    rating: 5,
    date: "2023-10-20",
    title: "Amazing fireworks!",
    comment: "These made our Diwali celebration unforgettable. Great height and colors!",
    verified: false
  }
];

export default function ProductDetailPage() {
  const { settings } = useContext(SettingsContext);
  const isDarkMode = settings?.darkMode || false;
  
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const { toggleWishlist, wishlistItems } = useWishlist();

  useEffect(() => {
    const found = dummyProducts.find((item) => item.id === id);
    setProduct(found);
    
    // Set related products (in real app, this would be based on category)
    setRelatedProducts(dummyProducts.filter(item => item.id !== id));
    
    // Reset selected image when product changes
    setSelectedImage(0);
  }, [id]);

  const handleAddToCart = () => {
    // Add to cart logic here
    alert(`Added ${quantity} ${product?.title} to cart!`);
  };

  const handleAddToWishlist = () => {
    toggleWishlist(product);
    
    const isInWishlist = wishlistItems.some(item => item.id === product?.id);
    if (!isInWishlist) {
      alert(`${product?.title} added to wishlist!`);
    } else {
      alert(`${product?.title} removed from wishlist!`);
    }
  };

  if (!product) {
    return (
      <div className={`text-center py-10 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        Product not found.
      </div>
    );
  }

  const productReviews = reviews.filter(review => review.productId === id);

  return (
    <div className={`max-w-6xl mx-auto p-4 md:p-6 mt-20 min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900' : ''
    }`}>
      {/* Breadcrumb */}
      <nav className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <a href="/" className={`hover:text-orange-500 ${isDarkMode ? 'text-gray-400 hover:text-orange-400' : ''}`}>Home</a>
            <svg className={`fill-current w-3 h-3 mx-3 ${isDarkMode ? 'text-gray-500' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
            </svg>
          </li>
          <li className="flex items-center">
            <a href={`/category/${product.category.toLowerCase().replace(/\s+/g, '-')}`} className={`hover:text-orange-500 ${isDarkMode ? 'text-gray-400 hover:text-orange-400' : ''}`}>{product.category}</a>
            <svg className={`fill-current w-3 h-3 mx-3 ${isDarkMode ? 'text-gray-500' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
            </svg>
          </li>
          <li className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{product.title}</li>
        </ol>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Image gallery */}
        <div className="flex-1">
          <div className="sticky top-4">
            <div className={`rounded-lg border p-4 mb-4 flex justify-center items-center h-80 ${
              isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <img
                src={product.images[selectedImage]}
                alt={product.title}
                className="max-h-72 object-contain mx-auto"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto py-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  className={`flex-shrink-0 border-2 rounded-md overflow-hidden ${
                    selectedImage === index 
                      ? 'border-orange-500' 
                      : isDarkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image}
                    alt={`${product.title} view ${index + 1}`}
                    className="h-16 w-16 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product details */}
        <div className="flex-1 space-y-4">
          <h1 className={`text-2xl md:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {product.title}
          </h1>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>₹{product.price}</p>
            {product.originalPrice && (
              <p className={`text-lg line-through ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>₹{product.originalPrice}</p>
            )}
            {product.originalPrice && (
              <span className="bg-orange-100 text-orange-800 text-sm font-semibold px-2 py-1 rounded">
                {Math.round((1 - product.price / product.originalPrice) * 100)}% off
              </span>
            )}
          </div>

          <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{product.description}</p>

          {product.safetyWarning && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-red-700 text-sm font-medium">{product.safetyWarning}</p>
            </div>
          )}

          <div className={`border-t border-b py-4 ${isDarkMode ? 'border-gray-700' : ''}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`font-medium ${isDarkMode ? 'text-gray-300' : ''}`}>Availability:</span>
              {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">In Stock ({product.stock} available)</span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className={`font-medium ${isDarkMode ? 'text-gray-300' : ''}`}>Quantity:</span>
              <div className={`flex items-center border rounded-md ${isDarkMode ? 'border-gray-700' : ''}`}>
                <button 
                  className={`px-3 py-1 transition-colors ${isDarkMode ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <span className={`px-3 py-1 border-l border-r ${isDarkMode ? 'border-gray-700 text-gray-300' : ''}`}>{quantity}</span>
                <button 
                  className={`px-3 py-1 transition-colors ${isDarkMode ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setQuantity(prev => prev + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button 
                className="flex-1 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition font-medium"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
              <button 
                className={`flex-1 border border-orange-500 text-orange-500 px-6 py-3 rounded-lg transition font-medium ${
                  isDarkMode ? 'hover:bg-orange-950' : 'hover:bg-orange-50'
                }`}
                onClick={handleAddToWishlist}
              >
                Add to Wishlist
              </button>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-4">
              {product.deliveryInfo.freeDelivery ? (
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : ''}`}>Free Delivery</span>
                </div>
              ) : (
                <div>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : ''}`}>Delivery: </span>
                  <span className={isDarkMode ? 'text-gray-400' : ''}>₹{product.deliveryInfo.deliveryCharge}</span>
                </div>
              )}
              <div>
                <span className={`font-medium ${isDarkMode ? 'text-gray-300' : ''}`}>Delivery by: </span>
                <span className={isDarkMode ? 'text-gray-400' : ''}>{product.deliveryInfo.deliveryTime}</span>
              </div>
            </div>
            <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}`}>{product.deliveryInfo.returnPolicy}</p>
          </div>
        </div>
      </div>

      {/* Product tabs */}
      <div className={`mt-12 border-b ${isDarkMode ? 'border-gray-700' : ''}`}>
        <nav className="flex flex-wrap gap-4">
          {['description', 'specifications', 'reviews'].map(tab => (
            <button
              key={tab}
              className={`py-3 px-4 font-medium capitalize transition-colors ${
                activeTab === tab 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="py-6">
        {activeTab === 'description' && (
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : ''}`}>Product Description</h3>
            <p className={`mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{product.detailedDescription}</p>
            
            <h4 className={`text-lg font-medium mb-3 ${isDarkMode ? 'text-gray-200' : ''}`}>Key Features</h4>
            <ul className="list-disc pl-5 space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'specifications' && (
          <div>
            <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : ''}`}>Specifications</h3>
            <div className={`border rounded-lg overflow-hidden ${isDarkMode ? 'border-gray-700' : ''}`}>
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className={`flex border-b last:border-b-0 ${isDarkMode ? 'border-gray-700' : ''}`}>
                  <div className={`w-1/3 md:w-1/4 p-3 font-medium ${
                    isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-50'
                  }`}>{key}</div>
                  <div className={`flex-1 p-3 ${isDarkMode ? 'text-gray-300' : ''}`}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : ''}`}>Customer Reviews</h3>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition text-sm">
                Write a Review
              </button>
            </div>

            {productReviews.length > 0 ? (
              <div className="space-y-6">
                {productReviews.map(review => (
                  <div key={review.id} className={`border-b pb-6 ${isDarkMode ? 'border-gray-700' : ''}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-medium">
                        {review.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-medium ${isDarkMode ? 'text-gray-200' : ''}`}>{review.user}</h4>
                          {review.verified && (
                            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Verified Purchase</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{review.date}</span>
                        </div>
                        <h5 className={`font-medium mb-1 ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{review.title}</h5>
                        <p className={isDarkMode ? 'text-gray-400' : 'text-gray-700'}>{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`text-center py-8 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                No reviews yet for this product.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : ''}`}>Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map(product => (
              <div key={product.id} className={`border rounded-lg overflow-hidden hover:shadow-md transition ${
                isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}>
                <div className={`h-48 flex items-center justify-center p-4 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-40 object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className={`font-medium mb-1 ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{product.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>₹{product.price}</span>
                    {product.originalPrice && (
                      <span className={`text-sm line-through ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>₹{product.originalPrice}</span>
                    )}
                  </div>
                  <button className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition text-sm">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}