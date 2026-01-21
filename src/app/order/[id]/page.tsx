"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface Proof {
  id: string;
  stage: string;
  imageUrl: string;
  uploadedAt: string;
}

interface Complaint {
  id: string;
  reason: string;
  createdAt: string;
}

interface Order {
  id: string;
  customerName: string;
  restaurantId: string;
  status: string;
  createdAt: string;
  proofs: Proof[];
  complaints: Complaint[];
}

export default function OrderTracking({ params }: { params: Promise<{ id: string }> }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    params.then((resolvedParams) => {
      setOrderId(resolvedParams.id);
    });
  }, [params]);

  useEffect(() => {
    if (!orderId) return;
    
    axios
      .get(`/api/order/${orderId}`)
      .then((res) => {
        setOrder(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching order:", error);
        setLoading(false);
      });
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Not Found</h1>
          <p className="text-gray-600">The order ID you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const stages = ["PREPARED", "PACKED", "DISPATCHED"];

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case "PREPARED":
        return "👨‍🍳";
      case "PACKED":
        return "📦";
      case "DISPATCHED":
        return "🚚";
      default:
        return "📋";
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "PREPARED":
        return "from-green-500 to-emerald-500";
      case "PACKED":
        return "from-blue-500 to-cyan-500";
      case "DISPATCHED":
        return "from-purple-500 to-pink-500";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  // Fraud detection logic
  const fraudScore = order.complaints.length > 0 && order.proofs.length >= stages.length 
    ? "SUSPICIOUS - Complaints exist despite complete proof timeline" 
    : order.complaints.length > 2 
    ? "HIGH RISK - Multiple complaints from this customer"
    : order.proofs.length < 2
    ? "POTENTIAL ISSUE - Missing proof uploads"
    : "NORMAL";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Order Timeline 📦</h1>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">Order ID</p>
              <p className="font-semibold text-gray-800">{order.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Customer</p>
              <p className="font-semibold text-gray-800">{order.customerName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Restaurant ID</p>
              <p className="font-semibold text-gray-800">{order.restaurantId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Current Status</p>
              <p className="font-semibold text-orange-600">{order.status}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>🕒</span>
            <span>Ordered: {new Date(order.createdAt).toLocaleString()}</span>
          </div>
        </div>

        {/* Fraud Detection Alert */}
        {fraudScore !== "NORMAL" && (
          <div className={`p-4 rounded-xl mb-6 ${
            fraudScore.includes("HIGH RISK") ? "bg-red-100 border border-red-300" :
            fraudScore.includes("SUSPICIOUS") ? "bg-yellow-100 border border-yellow-300" :
            "bg-orange-100 border border-orange-300"
          }`}>
            <h3 className="font-semibold text-gray-800 mb-1">⚠️ Fraud Detection Alert</h3>
            <p className={`text-sm ${
              fraudScore.includes("HIGH RISK") ? "text-red-800" :
              fraudScore.includes("SUSPICIOUS") ? "text-yellow-800" :
              "text-orange-800"
            }`}>
              {fraudScore}
            </p>
          </div>
        )}

        {/* Timeline */}
        <div className="space-y-4 mb-6">
          {stages.map((stage, index) => {
            const proof = order.proofs.find((p) => p.stage === stage);
            const isCompleted = !!proof;

            return (
              <div
                key={stage}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all ${
                  isCompleted ? "border-2 border-green-400" : "border-2 border-gray-200"
                }`}
              >
                <div className={`bg-gradient-to-r ${getStageColor(stage)} text-white p-4`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{getStageIcon(stage)}</span>
                      <div>
                        <h2 className="font-bold text-lg">{stage}</h2>
                        <p className="text-sm opacity-90">Step {index + 1} of {stages.length}</p>
                      </div>
                    </div>
                    {isCompleted ? (
                      <span className="bg-white text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                        ✓ Completed
                      </span>
                    ) : (
                      <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Pending
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  {proof ? (
                    <div className="space-y-3">
                      <img
                        src={proof.imageUrl}
                        alt={stage}
                        className="w-full rounded-lg shadow-md hover:shadow-xl transition-shadow"
                      />
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>📅</span>
                        <span>Uploaded: {new Date(proof.uploadedAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">⏳</div>
                      <p className="text-red-500 font-semibold">Not uploaded yet</p>
                      <p className="text-sm text-gray-500 mt-1">Waiting for restaurant to upload proof</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Complaints Section */}
        {order.complaints.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📢 Customer Complaints</h3>
            <div className="space-y-3">
              {order.complaints.map((complaint) => (
                <div key={complaint.id} className="border-l-4 border-red-500 pl-4 py-2 bg-red-50 rounded">
                  <p className="text-gray-800">{complaint.reason}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(complaint.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
