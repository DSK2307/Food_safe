"use client";

import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function TestPage() {
  const [customerName, setCustomerName] = useState("Test Customer");
  const [restaurantId, setRestaurantId] = useState("restaurant_001");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const createOrder = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/order", {
        customerName,
        restaurantId,
      });

      toast.success("Order created successfully!");
      
      const orderId = response.data.order.id;
      
      // Show order ID for 3 seconds, then redirect
      setTimeout(() => {
        router.push(`/order/${orderId}`);
      }, 3000);

      toast.success(`Order ID: ${orderId}`, { duration: 5000 });
      
    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  const createQuickTestOrder = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/test/create-order");
      
      toast.success("Test order created!");
      
      const orderId = response.data.order.id;
      toast.success(`Order ID: ${orderId}`, { duration: 5000 });
      
      setTimeout(() => {
        router.push(`/order/${orderId}`);
      }, 2000);
      
    } catch (error) {
      console.error("Error creating test order:", error);
      toast.error("Failed to create test order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <Toaster position="top-right" />
      
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">🧪 Test Order Creator</h1>
          <p className="text-gray-600 mb-6">Create test orders to test the system</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Name
              </label>
              <input
                className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Restaurant ID
              </label>
              <input
                className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter restaurant ID"
                value={restaurantId}
                onChange={(e) => setRestaurantId(e.target.value)}
              />
            </div>

            <button
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg w-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={createOrder}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Custom Order"}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            <button
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg w-full font-semibold hover:from-green-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={createQuickTestOrder}
              disabled={loading}
            >
              {loading ? "Creating..." : "⚡ Quick Test Order"}
            </button>
          </div>

          <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h3 className="font-semibold text-yellow-900 mb-2">💡 After Creating:</h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Copy the Order ID from the toast notification</li>
              <li>• You'll be redirected to the order tracking page</li>
              <li>• Go to /restaurant to upload proofs for this order</li>
              <li>• Or use Prisma Studio: <code className="bg-yellow-100 px-1 rounded">npx prisma studio</code></li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📚 Quick Links</h2>
          <div className="grid grid-cols-2 gap-3">
            <a
              href="/"
              className="p-3 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center"
            >
              🏠 Home
            </a>
            <a
              href="/restaurant"
              className="p-3 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all text-center"
            >
              🍽️ Restaurant
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
