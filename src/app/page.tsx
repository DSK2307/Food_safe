import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🍽️ Food Proof System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Revolutionary fraud detection system ensuring transparency in food delivery through proof-based tracking
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="text-5xl mb-4">👨‍🍳</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Restaurant Dashboard</h3>
            <p className="text-gray-600 mb-6">
              Upload proof images for each stage: Prepared, Packed, and Dispatched
            </p>
            <Link 
              href="/restaurant"
              className="inline-block bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all"
            >
              Go to Dashboard →
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Track Order</h3>
            <p className="text-gray-600 mb-6">
              View complete order timeline with photo proofs at each stage
            </p>
            <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
              URL: /order/[orderId]
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Fraud Detection</h3>
            <p className="text-gray-600 mb-6">
              AI-powered system detects suspicious patterns and flags potential fraud
            </p>
            <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg font-semibold">
              ✓ Auto-enabled
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">🎯 Key Features</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold text-gray-800">Proof-Based Tracking</h4>
                <p className="text-sm text-gray-600">Image uploads at every stage</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-semibold text-gray-800">Fraud Detection</h4>
                <p className="text-sm text-gray-600">Pattern analysis for suspicious activity</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">☁️</span>
              <div>
                <h4 className="font-semibold text-gray-800">Cloudinary Integration</h4>
                <p className="text-sm text-gray-600">Secure cloud image storage</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">💾</span>
              <div>
                <h4 className="font-semibold text-gray-800">Prisma + PostgreSQL</h4>
                <p className="text-sm text-gray-600">Robust database management</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <h4 className="font-semibold text-gray-800">Real-time Updates</h4>
                <p className="text-sm text-gray-600">Instant status tracking</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">🎨</span>
              <div>
                <h4 className="font-semibold text-gray-800">Modern UI/UX</h4>
                <p className="text-sm text-gray-600">Beautiful Tailwind CSS design</p>
              </div>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">🚀 Quick Setup</h2>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <span className="font-bold">1.</span>
              <div>
                <strong>Configure Database:</strong> Update DATABASE_URL in .env file
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <span className="font-bold">2.</span>
              <div>
                <strong>Setup Cloudinary:</strong> Add credentials in .env file
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <span className="font-bold">3.</span>
              <div>
                <strong>Run Migration:</strong> npx prisma migrate dev --name init
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <span className="font-bold">4.</span>
              <div>
                <strong>Start Server:</strong> npm run dev
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p className="text-sm">
            Built with Next.js 15, TypeScript, Prisma, PostgreSQL, and Cloudinary
          </p>
        </div>
      </div>
    </div>
  );
}
