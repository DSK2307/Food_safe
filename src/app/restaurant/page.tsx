"use client";

import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function RestaurantPage() {
  const [orderId, setOrderId] = useState("");
  const [stage, setStage] = useState("PREPARED");
  const [image, setImage] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const uploadProof = async () => {
    if (!orderId || !image) {
      toast.error("Missing orderId or image");
      return;
    }

    setUploading(true);

    try {
      // Upload image to Cloudinary
      const form = new FormData();
      form.append("file", image);
      form.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "");

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: form }
      );

      const cloudData = await cloudRes.json();

      if (!cloudData.secure_url) {
        throw new Error("Failed to upload image to Cloudinary");
      }

      // Save proof in database
      await axios.post("/api/proof/upload", {
        orderId,
        stage,
        imageUrl: cloudData.secure_url,
      });

      toast.success("Proof uploaded successfully!");
      setOrderId("");
      setImage(null);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload proof. Check console for details.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 p-8">
      <Toaster position="top-right" />
      
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Restaurant Dashboard 🍽️</h1>
        <p className="text-gray-600 mb-6">Upload proof of food preparation stages</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Order ID
            </label>
            <input
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stage
            </label>
            <select
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
            >
              <option value="PREPARED">Prepared</option>
              <option value="PACKED">Packed</option>
              <option value="DISPATCHED">Dispatched</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
            {image && (
              <p className="text-sm text-gray-600 mt-2">
                Selected: {image.name}
              </p>
            )}
          </div>

          <button
            className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-lg w-full font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={uploadProof}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Proof"}
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">📝 Instructions:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Enter the order ID you want to update</li>
            <li>• Select the current stage (Prepared, Packed, or Dispatched)</li>
            <li>• Upload a photo as proof of the current stage</li>
            <li>• Make sure you've configured Cloudinary in .env file</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
