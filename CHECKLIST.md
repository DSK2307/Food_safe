# ✅ Getting Started Checklist

Follow these steps in order to get your Food Proof System up and running!

---

## 📋 Pre-Setup Checklist

- [ ] Node.js 18+ installed
- [ ] Code editor (VS Code recommended)
- [ ] Terminal/Command Prompt access
- [ ] Internet connection (for Cloudinary and database)

---

## 🔧 Setup Steps

### Step 1: Database Setup
**Choose one option:**

#### Option A: Prisma Postgres (Easiest - Recommended)
- [ ] Open terminal in project folder
- [ ] Run: `npx prisma dev`
- [ ] Keep this terminal running!
- [ ] Open a NEW terminal for remaining steps

#### Option B: Your Own PostgreSQL
- [ ] Ensure PostgreSQL is installed and running
- [ ] Create a new database (optional)
- [ ] Update `DATABASE_URL` in `.env` file

---

### Step 2: Cloudinary Setup
- [ ] Go to https://cloudinary.com/
- [ ] Create free account (no credit card needed)
- [ ] After login, copy from dashboard:
  - [ ] Cloud Name
  - [ ] API Key
  - [ ] API Secret
- [ ] Create Upload Preset:
  - [ ] Click Settings → Upload tab
  - [ ] Scroll to "Upload presets"
  - [ ] Click "Add upload preset"
  - [ ] **Set "Signing Mode" to "Unsigned"** ← IMPORTANT!
  - [ ] Name it (e.g., "food_proof_uploads")
  - [ ] Click Save
- [ ] Update `.env` file with all Cloudinary values

---

### Step 3: Environment Variables
- [ ] Open `.env` file in the project root
- [ ] Fill in these values:
  ```env
  DATABASE_URL="..." (if using your own DB)
  CLOUDINARY_CLOUD_NAME="your_cloud_name"
  CLOUDINARY_API_KEY="your_api_key"
  CLOUDINARY_API_SECRET="your_api_secret"
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
  NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_preset_name"
  ```
- [ ] Save the file

---

### Step 4: Database Migration
- [ ] In terminal (not the one running `prisma dev`), run:
  ```bash
  npx prisma migrate dev --name init
  ```
- [ ] Wait for success message
- [ ] Verify tables were created

---

### Step 5: Generate Prisma Client (if needed)
- [ ] Run: `npx prisma generate`
- [ ] Wait for completion

---

### Step 6: Start Development Server
- [ ] Run: `npm run dev`
- [ ] Wait for "Ready" message
- [ ] Open browser to: http://localhost:3000

---

## 🧪 Testing Steps

### Test 1: View Home Page
- [ ] Navigate to http://localhost:3000
- [ ] Verify home page loads with all features

### Test 2: Create Test Order
- [ ] Go to http://localhost:3000/test
- [ ] Click "Quick Test Order"
- [ ] **IMPORTANT**: Copy the Order ID from toast notification
- [ ] Verify you're redirected to order page

### Test 3: Upload Proof Images
- [ ] Go to http://localhost:3000/restaurant
- [ ] Paste the Order ID you copied
- [ ] Select stage: "Prepared"
- [ ] Choose any image from your computer
- [ ] Click "Upload Proof"
- [ ] Verify success message
- [ ] Repeat for "Packed" and "Dispatched"

### Test 4: View Order Timeline
- [ ] Go to http://localhost:3000/order/[your-order-id]
- [ ] Verify all three stages show uploaded images
- [ ] Check timestamps are correct
- [ ] Verify fraud status shows "NORMAL"

### Test 5: Prisma Studio (Optional)
- [ ] Run: `npx prisma studio`
- [ ] Opens in browser (usually http://localhost:5555)
- [ ] Click "Order" table
- [ ] Verify your test order exists
- [ ] Click "Proof" table
- [ ] Verify your proofs are stored

---

## ✅ Verification Checklist

Your system is working correctly if:
- [ ] Home page loads without errors
- [ ] Test order creates successfully
- [ ] Images upload to Cloudinary
- [ ] Order timeline displays correctly
- [ ] All three stages (Prepared/Packed/Dispatched) work
- [ ] Timestamps show correctly
- [ ] No console errors in browser
- [ ] No terminal errors

---

## 🚨 Troubleshooting

### Database Issues
**Error: "Can't reach database server"**
- [ ] Check if PostgreSQL is running
- [ ] If using Prisma Postgres, ensure `npx prisma dev` is running
- [ ] Verify DATABASE_URL in `.env`

### Cloudinary Issues
**Error: "Failed to upload image"**
- [ ] Verify upload preset is "Unsigned"
- [ ] Check all Cloudinary variables in `.env`
- [ ] Ensure variables start with `NEXT_PUBLIC_` for client use
- [ ] Restart dev server after changing `.env`

### Prisma Issues
**Error: "Prisma Client not found"**
- [ ] Run: `npx prisma generate`
- [ ] Restart dev server

### Image Not Displaying
- [ ] Check browser console for errors
- [ ] Verify image URL in database (use Prisma Studio)
- [ ] Check Cloudinary dashboard for uploaded images

---

## 🎉 Success!

When all boxes are checked, your Food Proof System is fully operational!

### Next Steps:
1. Create more test orders
2. Test fraud detection by adding complaints
3. Customize the UI/styling
4. Add more features
5. Deploy to production (Vercel)

---

## 📚 Quick Reference

**Common Commands:**
```bash
npm run dev          # Start dev server
npx prisma studio    # Open database GUI
npx prisma dev       # Start Prisma Postgres
npx prisma generate  # Generate Prisma client
```

**URLs:**
- Home: http://localhost:3000
- Restaurant: http://localhost:3000/restaurant
- Test Creator: http://localhost:3000/test
- Order Tracking: http://localhost:3000/order/[id]

---

**Need Help?** Check:
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [README.md](README.md) - Complete documentation
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Technical overview
