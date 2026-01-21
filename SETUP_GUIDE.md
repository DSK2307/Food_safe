# 🚀 Quick Start Guide

## Step-by-Step Setup Instructions

### 1️⃣ Database Setup (Choose One)

#### **Option A: Prisma Postgres (Recommended - Easiest)**

Open a terminal and run:
```bash
npx prisma dev
```

This will:
- Start a local PostgreSQL database
- Automatically configure your DATABASE_URL
- Keep running in the background

Keep this terminal open! Then open a NEW terminal and continue with step 2.

#### **Option B: Your Own PostgreSQL**

If you have PostgreSQL already installed:
1. Make sure it's running
2. Update `DATABASE_URL` in `.env` file with your connection string
3. Continue to step 2

---

### 2️⃣ Cloudinary Setup

1. **Create Account**
   - Go to: https://cloudinary.com/
   - Sign up for free (no credit card needed)

2. **Get Credentials**
   - After login, you'll see your dashboard
   - Copy these values:
     - Cloud Name
     - API Key
     - API Secret

3. **Create Upload Preset**
   - Click Settings (gear icon)
   - Click "Upload" tab
   - Scroll to "Upload presets" section
   - Click "Add upload preset"
   - **Important**: Set "Signing Mode" to **"Unsigned"**
   - Give it a name (e.g., `food_proof_uploads`)
   - Click "Save"

4. **Update .env File**
   ```env
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="food_proof_uploads"
   ```

---

### 3️⃣ Run Database Migration

In your terminal (NOT the one running `prisma dev`):

```bash
npx prisma migrate dev --name init
```

This creates all the database tables (Order, Proof, Complaint).

---

### 4️⃣ Start the Application

```bash
npm run dev
```

Open your browser to: **http://localhost:3000**

---

## 🎯 Testing the App

### Method 1: Create Test Order via API

1. **Create a test order:**

   Open a new terminal and run:
   ```bash
   curl -X POST http://localhost:3000/api/test/create-order
   ```

   Or use Postman/Insomnia to POST to:
   ```
   http://localhost:3000/api/test/create-order
   ```

2. **Copy the order ID from the response**

3. **Upload proofs:**
   - Go to http://localhost:3000/restaurant
   - Paste the order ID
   - Upload images for each stage

4. **Track the order:**
   - Visit http://localhost:3000/order/[paste-order-id-here]

---

### Method 2: Use Prisma Studio (Visual Database Editor)

1. **Open Prisma Studio:**
   ```bash
   npx prisma studio
   ```

2. **Create an order manually:**
   - Click on "Order" model
   - Click "Add record"
   - Fill in:
     - customerName: "John Doe"
     - restaurantId: "restaurant_123"
     - status: "PLACED"
   - Click "Save 1 change"
   - Copy the generated ID

3. **Upload proofs** via Restaurant Dashboard

4. **Track** via `/order/[id]`

---

## 📋 Quick Reference

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Overview and navigation |
| Restaurant Dashboard | `/restaurant` | Upload proof images |
| Order Tracking | `/order/[id]` | View order timeline |

---

## ⚠️ Common Issues

### "Can't reach database server"
- If using Prisma Postgres: Make sure `npx prisma dev` is running
- If using own DB: Check PostgreSQL is running and DATABASE_URL is correct

### "Failed to upload image to Cloudinary"
- Verify your upload preset is set to "Unsigned"
- Check all NEXT_PUBLIC_* variables in .env
- Restart dev server after changing .env

### "Prisma Client not found"
- Run: `npx prisma generate`
- Restart dev server

---

## 🎉 You're All Set!

Your food proof system is now ready to use. Start by:
1. Creating test orders
2. Uploading proofs
3. Tracking orders
4. Testing fraud detection

For more details, see the main [README.md](README.md)
