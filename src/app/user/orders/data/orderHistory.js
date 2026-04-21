// app/user/orders/orderHistory.js

export const orderHistory = [
  {
    id: "ORD-12345",
    date: "2023-10-15",
    status: "delivered",
    items: [
      { name: "Thunder Rocket", quantity: 1, price: 14.99 },
      { name: "Color Burst", quantity: 2, price: 9.99 }
    ],
    total: 34.97,
    trackingNumber: "TRK78901234"
  },
  {
    id: "ORD-12346",
    date: "2023-09-28",
    status: "shipped",
    items: [
      { name: "Magic Sparkler", quantity: 3, price: 5.99 },
      { name: "Aerial Bomb", quantity: 1, price: 12.99 }
    ],
    total: 30.96,
    trackingNumber: "TRK56789012"
  },
  {
    id: "ORD-12347",
    date: "2023-08-10",
    status: "delivered",
    items: [
      { name: "5000 Wala", quantity: 1, price: 24.99 },
      { name: "Green Sparkler", quantity: 2, price: 6.99 }
    ],
    total: 38.97,
    trackingNumber: "TRK34567890"
  }
];
