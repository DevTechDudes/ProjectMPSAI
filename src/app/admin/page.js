// app/admin/page.jsx

"use client";

import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner"; // ✅ Added toast
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/Textarea";
import { motion } from "framer-motion";
import { Download, LogOut, Pencil, Trash2 } from "lucide-react";

export default function AdminPanel() {
  const [products, setProducts] = useState([
    {
      id: 1,
      title: "Sparkler Box",
      description: "Colorful sparklers",
      price: 120,
      category: "Sparklers",
      image: "https://via.placeholder.com/200x150?text=Sparkler+Box",
    },
    {
      id: 2,
      title: "Rocket Pack",
      description: "High flying rockets",
      price: 350,
      category: "Rockets",
      image: "https://via.placeholder.com/200x150?text=Rocket+Pack",
    },
  ]);

  const [recentOrders] = useState([
    { id: "ORD001", customer: "Arun", total: 1499 },
    { id: "ORD002", customer: "Deepa", total: 2349 },
    { id: "ORD003", customer: "Kumar", total: 999 },
  ]);

  const [editMode, setEditMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ title: "", description: "", price: "", category: "", image: "" });

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setEditMode(true);
  };

  const handleUpdate = () => {
    const updatedProducts = products.map((p) =>
      p.id === selectedProduct.id ? selectedProduct : p
    );
    setProducts(updatedProducts);
    setEditMode(false);

    toast.success("Product Updated", {
      description: `${selectedProduct.title} updated successfully.`,
    });
  };

  const handleDelete = (id) => {
    const deletedProduct = products.find((p) => p.id === id);
    const filtered = products.filter((p) => p.id !== id);
    setProducts(filtered);

    toast.error("Product Deleted", {
      description: `${deletedProduct?.title} was removed.`,
    });
  };

  const handleAddProduct = () => {
    const newId = products.length + 1;
    setProducts([...products, { ...newProduct, id: newId }]);
    toast.success("Product Added", {
      description: `${newProduct.title} added successfully.`,
    });

    setNewProduct({ title: "", description: "", price: "", category: "", image: "" });
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto w-full overflow-x-hidden">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">Admin Dashboard</h1>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
          <TabsTrigger value="orders">📦 Orders</TabsTrigger>
          <TabsTrigger value="manage">🧰 Products</TabsTrigger>
          <TabsTrigger value="add">➕ Add</TabsTrigger>
          <TabsTrigger value="settings">⚙️ Settings</TabsTrigger>
        </TabsList>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <div className="border rounded p-4 shadow w-full overflow-auto">
            <h2 className="text-base sm:text-lg font-semibold mb-2">Recent Orders</h2>
            <ul className="space-y-2">
              {recentOrders.map((order) => (
                <li key={order.id} className="border p-2 rounded flex justify-between text-xs sm:text-sm">
                  <span>{order.id} - {order.customer}</span>
                  <span className="font-semibold">₹{order.total}</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        {/* Manage Products Tab */}
        <TabsContent value="manage">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-xl p-4 shadow-md bg-white space-y-3">
                <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded-md" />
                <div className="space-y-1 text-xs sm:text-sm">
                  {editMode && selectedProduct?.id === product.id ? (
                    <>
                      <Input
                        value={selectedProduct.title}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, title: e.target.value })}
                        placeholder="Title"
                      />
                      <Textarea
                        value={selectedProduct.description}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, description: e.target.value })}
                        placeholder="Description"
                      />
                      <Input
                        type="number"
                        value={selectedProduct.price}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, price: e.target.value })}
                        placeholder="Price"
                      />
                      <Input
                        value={selectedProduct.category}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, category: e.target.value })}
                        placeholder="Category"
                      />
                      <Input
                        value={selectedProduct.image}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, image: e.target.value })}
                        placeholder="Image URL"
                      />
                      <Button onClick={handleUpdate} className="w-fit mt-2">Update</Button>
                    </>
                  ) : (
                    <>
                      <h2 className="text-base font-semibold">{product.title}</h2>
                      <p className="text-gray-600">{product.description}</p>
                      <p><span className="font-medium">Category:</span> {product.category}</p>
                      <p><span className="font-medium">Price:</span> ₹{product.price}</p>
                    </>
                  )}
                </div>
                {!editMode && (
                  <div className="flex flex-wrap justify-between gap-2 pt-2">
                    <Button onClick={() => handleEdit(product)} className="flex gap-1 items-center">
                      <Pencil size={16} /> Edit
                    </Button>
                    <Button variant="destructive" onClick={() => handleDelete(product.id)} className="flex gap-1 items-center">
                      <Trash2 size={16} /> Delete
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Add Product Tab */}
        <TabsContent value="add">
          <div className="border p-4 rounded shadow grid gap-4">
            <h2 className="text-base sm:text-lg font-semibold mb-2">Add New Product</h2>
            <Input
              placeholder="Product Title"
              value={newProduct.title}
              onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
            />
            <Textarea
              placeholder="Product Description"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            />
            <Input
              placeholder="Price (₹)"
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <Input
              placeholder="Category (e.g., Rockets, Sparklers)"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            />
            <Input
              placeholder="Image URL"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <Button onClick={handleAddProduct} className="w-fit">Add Product</Button>
          </div>
        </TabsContent>

        {/* Admin Settings Tab */}
        <TabsContent value="settings">
          <div className="border p-4 rounded shadow space-y-4">
            <h2 className="text-base sm:text-lg font-semibold">Admin Settings</h2>
            <Input placeholder="Change Email" type="email" />
            <Input placeholder="New Password" type="password" />
            <div className="flex flex-col sm:flex-row gap-4">
              <Button>Save Changes</Button>
              <Button variant="destructive" className="flex gap-2 items-center">
                <LogOut size={16} /> Logout
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* ✅ Show toast notifications */}
      <Toaster richColors />
    </div>
  );
}
