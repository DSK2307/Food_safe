# 🍽️ Food Proof System

A comprehensive fraud detection system for food delivery that ensures transparency through proof-based tracking at every stage of order preparation and delivery.

## ✨ Features

- **Proof-Based Tracking**: Upload image proofs at preparation, packing, and dispatch stages
- **Fraud Detection**: Automatic pattern analysis to detect suspicious activities
- **Real-time Timeline**: Customers can track their orders with visual proof
- **Restaurant Dashboard**: Easy-to-use interface for uploading proofs
- **Complaint Management**: Track and analyze customer complaints
- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Image Storage**: Cloudinary
- **Notifications**: React Hot Toast

## 📦 Installation & Setup

### 1. Install Dependencies

The packages are already installed, but if you need to reinstall:

```bash
npm install
```

### 2. Set up Cloudinary

1. Create a free account at [Cloudinary](https://cloudinary.com/)
2. Get your credentials from the dashboard
3. Create an **upload preset** (Settings → Upload → Upload presets)
   - Set it to "Unsigned" for easier client-side uploads

### 3. Configure Environment Variables

Update the `.env` file with your credentials:

```env
# Database - Use Prisma Postgres (easiest) or your own PostgreSQL
DATABASE_URL="your_postgresql_connection_string"

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# Public Cloudinary variables (for client-side uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="your_upload_preset_name"
```

### 4. Set up Database

#### Option A: Use Prisma Postgres (Recommended for Quick Start)

```bash
# Start local Prisma Postgres
npx prisma dev

# In another terminal, run the migration
npx prisma migrate dev --name init
```

#### Option B: Use Your Own PostgreSQL

```bash
# Make sure PostgreSQL is running, then:
npx prisma migrate dev --name init
```

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📱 Application Pages

### 1. Home Page (`/`)
- Overview of the system
- Navigation to all features  
- Setup instructions

### 2. Restaurant Dashboard (`/restaurant`)
- Upload proof images for orders
- Select order stage (Prepared, Packed, Dispatched)
- Real-time upload feedback

### 3. Order Tracking (`/order/[id]`)
- View complete order timeline
- See all proof images with timestamps
- Fraud detection alerts
- View customer complaints

## 🔧 API Routes

### Create Order
```typescript
POST /api/order
Body: { customerName: string, restaurantId: string }
```

### Get All Orders
```typescript
GET /api/order
```

### Get Single Order
```typescript
GET /api/order/[id]
```

### Upload Proof
```typescript
POST /api/proof/upload
Body: { orderId: string, stage: string, imageUrl: string }
```

### Submit Complaint
```typescript
POST /api/complaint
Body: { orderId: string, reason: string }
```

## 🎯 Usage Flow

### For Restaurants:

1. Navigate to `/restaurant`
2. Enter the Order ID
3. Select the current stage (Prepared/Packed/Dispatched)
4. Upload a photo as proof
5. Submit - the order status updates automatically

### For Customers:

1. Visit `/order/[your-order-id]`
2. View the complete timeline with proofs
3. Check fraud detection alerts
4. See all uploaded images with timestamps

## 🔍 Fraud Detection Logic

The system automatically detects potential fraud:

- **SUSPICIOUS**: Complaints exist despite complete proof timeline
- **HIGH RISK**: Multiple complaints from same customer (>2)
- **POTENTIAL ISSUE**: Missing proof uploads (<2 stages completed)
- **NORMAL**: Everything looks good

## 📊 Database Schema

### Order Model
- id, customerName, restaurantId, status, createdAt
- Relations: proofs[], complaints[]

### Proof Model
- id, orderId, stage, imageUrl, uploadedAt
- Relation: order

### Complaint Model
- id, orderId, reason, createdAt
- Relation: order

## 📝 Testing the System

### 1. Create a Test Order (Using Prisma Studio)

```bash
npx prisma studio
```

Create an order with:
- customerName: "John Doe"
- restaurantId: "restaurant_123"
- status: "PLACED"

Copy the generated ID.

### 2. Upload Proofs

1. Go to `/restaurant`
2. Paste the order ID
3. Upload images for each stage

### 3. Track the Order

Visit `/order/[order-id]` to see the timeline!

## 🐛 Troubleshooting

### Database Connection Issues
- Make sure PostgreSQL is running
- Check your DATABASE_URL in .env
- Try `npx prisma dev` for quick local setup

### Cloudinary Upload Fails
- Verify your upload preset is "Unsigned"
- Check environment variables in .env
- Make sure variables start with NEXT_PUBLIC_ for client-side access

### Prisma Client Errors
- Run `npx prisma generate`
- Delete node_modules and reinstall

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

**Built with ❤️ using Next.js, Prisma, and Cloudinary**

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
