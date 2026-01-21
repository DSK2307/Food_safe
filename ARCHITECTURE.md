# 🏗️ System Architecture

## Overview Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   👨‍🍳 Restaurant              📱 Customer                        │
│   /restaurant              /order/[id]                          │
│   - Upload proofs          - View timeline                      │
│   - Update status          - Track order                        │
│                            - See proofs                         │
│                            - View alerts                        │
└──────────────┬────────────────────────┬─────────────────────────┘
               │                        │
               ▼                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS APP ROUTER                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📄 Pages (app/)                                                │
│  ├── page.tsx (Home)                                            │
│  ├── restaurant/page.tsx (Dashboard)                            │
│  ├── order/[id]/page.tsx (Tracking)                             │
│  └── test/page.tsx (Test Creator)                               │
│                                                                 │
└──────────────┬──────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API ROUTES (app/api/)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🔌 Endpoints:                                                  │
│  ├── POST   /api/order              (Create order)              │
│  ├── GET    /api/order              (List orders)               │
│  ├── GET    /api/order/[id]         (Get single order)          │
│  ├── POST   /api/proof/upload       (Upload proof)              │
│  ├── POST   /api/complaint          (Submit complaint)          │
│  └── POST   /api/test/create-order  (Quick test)                │
│                                                                 │
└────┬──────────────────────────────────────┬─────────────────────┘
     │                                      │
     ▼                                      ▼
┌────────────────────────┐    ┌────────────────────────────────┐
│   PRISMA ORM           │    │   CLOUDINARY API               │
│   (lib/prisma.ts)      │    │   (Image Storage)              │
├────────────────────────┤    ├────────────────────────────────┤
│                        │    │                                │
│  • Type-safe queries   │    │  • Image upload                │
│  • Auto-completion     │    │  • CDN delivery                │
│  • Relation handling   │    │  • URL generation              │
│  • Migration system    │    │  • Optimization                │
│                        │    │                                │
└───────┬────────────────┘    └────────────────────────────────┘
        │
        ▼
┌────────────────────────────────────────────────────────────────┐
│                    POSTGRESQL DATABASE                         │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  📊 Tables:                                                    │
│                                                                │
│  ┌─────────────┐         ┌──────────────┐                     │
│  │   Order     │◄────┐   │    Proof     │                     │
│  ├─────────────┤     │   ├──────────────┤                     │
│  │ id          │     └───┤ orderId      │                     │
│  │ customer    │         │ stage        │                     │
│  │ restaurant  │         │ imageUrl     │                     │
│  │ status      │         │ uploadedAt   │                     │
│  │ createdAt   │         └──────────────┘                     │
│  └──────┬──────┘                                               │
│         │                                                      │
│         │           ┌──────────────┐                           │
│         └───────────┤  Complaint   │                           │
│                     ├──────────────┤                           │
│                     │ orderId      │                           │
│                     │ reason       │                           │
│                     │ createdAt    │                           │
│                     └──────────────┘                           │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. Upload Proof Flow

```
Restaurant User
      │
      ├─[1]─► Select image file
      │
      ├─[2]─► Click "Upload Proof"
      │
      ▼
Client-Side (restaurant/page.tsx)
      │
      ├─[3]─► Upload to Cloudinary API
      │       (Direct client-side upload)
      │
      ▼
Cloudinary
      │
      ├─[4]─► Returns image URL
      │
      ▼
Client-Side
      │
      ├─[5]─► POST /api/proof/upload
      │       { orderId, stage, imageUrl }
      │
      ▼
API Route (/api/proof/upload/route.ts)
      │
      ├─[6]─► Create Proof record
      │
      ├─[7]─► Update Order status
      │
      ▼
PostgreSQL Database
      │
      ├─[8]─► Returns success
      │
      ▼
Client-Side
      │
      └─[9]─► Show success toast
```

---

### 2. Order Tracking Flow

```
Customer
      │
      ├─[1]─► Visit /order/[orderId]
      │
      ▼
Next.js Page (order/[id]/page.tsx)
      │
      ├─[2]─► useEffect triggers
      │
      ├─[3]─► GET /api/order/[id]
      │
      ▼
API Route (/api/order/[id]/route.ts)
      │
      ├─[4]─► Prisma query:
      │       findUnique({
      │         include: { proofs, complaints }
      │       })
      │
      ▼
PostgreSQL Database
      │
      ├─[5]─► Returns order with relations
      │
      ▼
API Route
      │
      ├─[6]─► JSON response
      │
      ▼
Client-Side
      │
      ├─[7]─► Set order state
      │
      ├─[8]─► Calculate fraud score
      │
      ├─[9]─► Render timeline UI
      │       • Show stages
      │       • Display images
      │       • Show fraud alerts
      │       • List complaints
      │
      ▼
User sees complete timeline
```

---

### 3. Fraud Detection Flow

```
Order Data Retrieved
      │
      ▼
Fraud Detection Logic (client-side)
      │
      ├─[Check 1]─► complaints.length > 0 && proofs.length >= 3?
      │             └─► YES: "SUSPICIOUS"
      │
      ├─[Check 2]─► complaints.length > 2?
      │             └─► YES: "HIGH RISK"
      │
      ├─[Check 3]─► proofs.length < 2?
      │             └─► YES: "POTENTIAL ISSUE"
      │
      └─[Default]─► "NORMAL"
```

---

## Technology Stack Layers

```
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER              │
├─────────────────────────────────────────┤
│  • React 19 (Server Components)         │
│  • TypeScript (Type Safety)             │
│  • Tailwind CSS (Styling)               │
│  • React Hot Toast (Notifications)      │
└─────────────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│         APPLICATION LAYER               │
├─────────────────────────────────────────┤
│  • Next.js 15 App Router                │
│  • API Routes                           │
│  • Server Actions                       │
│  • Axios (HTTP Client)                  │
└─────────────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│         DATA ACCESS LAYER               │
├─────────────────────────────────────────┤
│  • Prisma ORM                           │
│  • Type-safe queries                    │
│  • Migration system                     │
└─────────────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────┐
│         PERSISTENCE LAYER               │
├─────────────────────────────────────────┤
│  • PostgreSQL Database                  │
│  • Relational data model                │
│  • ACID compliance                      │
└─────────────────────────────────────────┘

        ┌────────────────────┐
        │  EXTERNAL SERVICES │
        ├────────────────────┤
        │  • Cloudinary CDN  │
        │  • Image Storage   │
        └────────────────────┘
```

---

## Security Architecture

```
┌─────────────────────────────────────────────────┐
│                  CLIENT SIDE                    │
├─────────────────────────────────────────────────┤
│  ✓ HTTPS only (production)                      │
│  ✓ Environment variables (NEXT_PUBLIC_*)        │
│  ✓ Client-side validation                       │
│  ✓ Unsigned uploads (Cloudinary preset)         │
└─────────────────────────────────────────────────┘
                       ▼
┌─────────────────────────────────────────────────┐
│                  SERVER SIDE                    │
├─────────────────────────────────────────────────┤
│  ✓ API route validation                         │
│  ✓ Prisma prepared statements (SQL injection)   │
│  ✓ Environment variables (.env)                 │
│  ✓ Error handling & logging                     │
└─────────────────────────────────────────────────┘
                       ▼
┌─────────────────────────────────────────────────┐
│                  DATABASE                       │
├─────────────────────────────────────────────────┤
│  ✓ Connection pooling                           │
│  ✓ TLS/SSL connections                          │
│  ✓ Schema validation                            │
└─────────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌──────────────────────────────────────────────────┐
│                   VERCEL                         │
│  ┌────────────────────────────────────────┐      │
│  │        Next.js Application             │      │
│  │  • Serverless Functions (API Routes)   │      │
│  │  • Edge Runtime (Pages)                │      │
│  │  • Static Assets                       │      │
│  │  • Automatic HTTPS                     │      │
│  └────────────────────────────────────────┘      │
└──────────────────────────────────────────────────┘
                     │
                     ├────────────► Cloudinary (Images)
                     │
                     └────────────► PostgreSQL
                                    (Vercel Postgres / Supabase / Railway)
```

---

## Request/Response Cycle

```
1. User Action (Click button)
         │
         ▼
2. Client Event Handler
         │
         ▼
3. HTTP Request (axios.post/get)
         │
         ▼
4. Next.js API Route
         │
         ▼
5. Prisma Query
         │
         ▼
6. PostgreSQL Database
         │
         ▼
7. Data Returned to Prisma
         │
         ▼
8. API Route Formats Response
         │
         ▼
9. JSON Sent to Client
         │
         ▼
10. State Updated (useState/useEffect)
         │
         ▼
11. React Re-renders UI
         │
         ▼
12. User Sees Result
```

---

## File Structure & Responsibilities

```
app/
├── page.tsx                    ➜ Home/Landing page
├── layout.tsx                  ➜ Root layout (metadata, fonts)
│
├── restaurant/
│   └── page.tsx               ➜ Restaurant dashboard
│                                 - Image upload UI
│                                 - Cloudinary integration
│                                 - Toast notifications
│
├── order/[id]/
│   └── page.tsx               ➜ Customer order tracking
│                                 - Timeline visualization
│                                 - Fraud detection display
│                                 - Image gallery
│
├── test/
│   └── page.tsx               ➜ Developer test tools
│                                 - Quick order creation
│                                 - Testing utilities
│
└── api/
    ├── order/
    │   ├── route.ts           ➜ Create/List orders
    │   └── [id]/route.ts      ➜ Get single order
    │
    ├── proof/upload/
    │   └── route.ts           ➜ Save proof to DB
    │
    ├── complaint/
    │   └── route.ts           ➜ Submit complaint
    │
    └── test/create-order/
        └── route.ts           ➜ Test order creation

lib/
└── prisma.ts                  ➜ Prisma client singleton
                                 - Prevents multiple instances
                                 - Development optimization

prisma/
└── schema.prisma              ➜ Database schema definition
                                 - Models
                                 - Relations
                                 - Indexes
```

---

This architecture ensures:
✅ **Scalability** - Serverless functions scale automatically
✅ **Performance** - CDN for images, optimized queries
✅ **Security** - Environment variables, prepared statements
✅ **Maintainability** - Type safety, clear structure
✅ **Developer Experience** - Hot reload, type hints, error messages
