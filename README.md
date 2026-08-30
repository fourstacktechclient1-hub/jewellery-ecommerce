# 💎 Jewellery E-Commerce Monorepo

Complete Full-Stack Jewellery E-Commerce Platform consisting of **Customer Storefront**, **Admin Dashboard**, and **Next.js Backend API (Prisma + PostgreSQL)**.

---

## 🏗️ Project Structure

```text
jewellery-ecommerce/
├── frontend/          # React 19 + Vite (Customer Storefront UI)
├── admin/             # React 19 + Vite (Admin Dashboard UI)
├── backend/           # Next.js 16 (App Router + API Routes + Prisma ORM)
├── LIVE.md            # Vercel Deployment Guide
└── README.md          # Project Setup & Local Run Guide
```

---

## ⚡ Tech Stack

- **Frontend:** React 19, Vite, TailwindCSS, Axios, Lucide Icons
- **Admin Panel:** React 19, Vite, TailwindCSS, Ant Design, Recharts, Lucide Icons
- **Backend:** Next.js 16 (App Router API), Prisma ORM, PostgreSQL / Neon Postgres, JWT Authentication, Cloudinary
- **Database:** PostgreSQL (Neon.tech / Supabase / Local PostgreSQL)

---

## 🚀 Getting Started (Step-by-Step Local Setup)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/KrishGoyani20/jewellery.git
cd jewellery
```
*Or using SSH:*
```bash
git clone git@github.com:KrishGoyani20/jewellery.git
cd jewellery
```

---

### 2️⃣ Install All Dependencies

You can install all dependencies for Frontend, Admin, and Backend in one single command:

```bash
npm run install:all
```

*Or install individually:*
```bash
# Frontend
cd frontend && npm install && cd ..

# Admin
cd admin && npm install && cd ..

# Backend
cd backend && npm install && cd ..
```

---

### 3️⃣ Environment Variables Setup

Create a `.env` file inside the **`backend/`** directory:

**File:** `backend/.env`
```env
# PostgreSQL / Neon Database URL
DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-snowy-rice-ayyvxkpi-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require"

# JWT Secret for Authentication
JWT_SECRET="your-super-secret-jwt-key"

# Cloudinary (For Image Uploads - Optional in local)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

---

### 4️⃣ Database Setup (Prisma)

Push your database schema to create all tables (`User`, `Product`, `Category`, `Order`, `OrderItem`):

```bash
cd backend
npx prisma db push
cd ..
```

*(Optional) To view/manage database visually in your browser:*
```bash
cd backend
npx prisma studio
```

---

### 5️⃣ Run the Project

You can run **all 3 services together** with one command from the root folder:

```bash
npm run dev
```

#### 🌐 Default Local Ports:
| Module | URL | Description |
| :--- | :--- | :--- |
| **Frontend** | [http://localhost:5173](http://localhost:5173) | Customer Storefront |
| **Admin Panel** | [http://localhost:3002](http://localhost:3002) | Admin Management Dashboard |
| **Backend API** | [http://localhost:3000](http://localhost:3000) | Next.js REST API & Endpoints |

---

### 🔑 Default Admin Login Credentials:
- **Email:** `admin@gmail.com`
- **Password:** `admin@1234`

---

### 💻 Run Services Individually (Optional)

If you prefer to run services in separate terminals:

```bash
# Terminal 1: Run Backend
npm run dev:backend

# Terminal 2: Run Customer Frontend
npm run dev:frontend

# Terminal 3: Run Admin Panel
npm run dev:admin
```

---

## 📦 Production Build

To build all apps for production:
```bash
npm run build
```

Or individually:
```bash
npm run build:frontend
npm run build:admin
npm run build:backend
```

---

## 🌐 Live Deployment Guide (Vercel)

For step-by-step instructions on deploying Frontend, Backend, and Admin to **Vercel**, check [LIVE.md](./LIVE.md).

---

## 📄 License
This project is private and proprietary.

---

## 📂 Detailed Project Structure

```text
jewellery-ecommerce/
├── 📁 admin/                         # Admin Dashboard (React 19 + Vite + AntD)
│   ├── 📁 public/                    # Static Assets (favicons, icons)
│   ├── 📁 src/
│   │   ├── 📁 assets/                # Images & SVGs
│   │   ├── 📁 components/            # Layout & UI components (AdminLayout)
│   │   ├── 📁 pages/                 # Admin view pages
│   │   │   ├── AddProduct.tsx        # Add / Edit products
│   │   │   ├── Dashboard.tsx         # Analytics & statistics dashboard
│   │   │   ├── Login.tsx             # Admin authentication
│   │   │   ├── ManageCategories.tsx  # Category management
│   │   │   ├── ManageCoupons.tsx     # Discount & coupon management
│   │   │   ├── ManageCustomers.tsx   # Customer list & accounts
│   │   │   ├── ManageReviews.tsx     # Customer reviews moderation
│   │   │   ├── OrderDetails.tsx      # Single order view & status update
│   │   │   ├── Orders.tsx            # Order management list
│   │   │   ├── Products.tsx          # Product catalog management
│   │   │   └── Settings.tsx          # Store settings & configs
│   │   ├── App.tsx                   # Main Admin routing & providers
│   │   ├── index.css                 # Global CSS & Tailwind styles
│   │   └── main.tsx                  # React entry point
│   ├── package.json
│   ├── vercel.json                   # Vercel deployment config
│   └── vite.config.ts                # Vite configuration
│
├── 📁 backend/                       # Backend API (Next.js 16 App Router + Prisma)
│   ├── 📁 prisma/
│   │   └── schema.prisma             # Database schema (PostgreSQL / Neon)
│   ├── 📁 public/                    # Static public assets
│   ├── 📁 src/
│   │   ├── 📁 app/
│   │   │   ├── 📁 api/               # Next.js REST API endpoints
│   │   │   │   ├── 📁 auth/          # Login, Register & Session verification
│   │   │   │   ├── 📁 categories/    # Categories CRUD
│   │   │   │   ├── 📁 orders/        # Orders creation, status & history
│   │   │   │   ├── 📁 products/      # Products CRUD & filters
│   │   │   │   └── 📁 upload/        # Cloudinary image upload endpoint
│   │   │   ├── layout.tsx            # Root Next.js layout
│   │   │   └── page.tsx              # API root / status page
│   │   └── 📁 lib/
│   │       ├── auth.ts               # JWT sign & verify helpers
│   │       ├── prisma.ts             # Prisma client singleton instance
│   │       └── staticData.ts         # Fallback data & defaults
│   ├── .env                          # Database & secret credentials
│   ├── next.config.ts                # Next.js configuration
│   └── package.json
│
├── 📁 frontend/                      # Customer Storefront (React 19 + Vite)
│   ├── 📁 public/                    # Public static assets
│   ├── 📁 src/
│   │   ├── 📁 assets/                # Banners & images
│   │   ├── 📁 components/            # Reusable UI components (Header, Footer, Layout)
│   │   ├── 📁 context/               # React Context Providers
│   │   │   ├── AuthContext.tsx       # User authentication state
│   │   │   ├── CartContext.tsx       # Cart state & local storage sync
│   │   │   └── WishlistContext.tsx   # Wishlist state management
│   │   ├── 📁 pages/                 # Customer storefront pages
│   │   │   ├── About.tsx             # About Us page
│   │   │   ├── Cart.tsx              # Shopping cart view
│   │   │   ├── Checkout.tsx          # Checkout & address form
│   │   │   ├── Contact.tsx           # Contact & support page
│   │   │   ├── Home.tsx              # Landing page (Hero, Categories, Featured)
│   │   │   ├── Login.tsx             # Customer login
│   │   │   ├── MyOrders.tsx          # Customer order history
│   │   │   ├── ProductDetails.tsx    # Product details & image gallery
│   │   │   ├── Register.tsx          # Customer registration
│   │   │   ├── Shop.tsx              # Shop catalogue with filters
│   │   │   └── Wishlist.tsx          # Saved favorite items
│   │   ├── App.tsx                   # Customer routing & layout
│   │   ├── index.css                 # Global CSS & Tailwind styles
│   │   └── main.tsx                  # React entry point
│   ├── package.json
│   ├── vercel.json                   # Vercel deployment config
│   └── vite.config.ts                # Vite configuration
│
├── LIVE.md                           # Comprehensive Vercel deployment manual
├── package.json                      # Monorepo root scripts (dev, build, install:all)
└── README.md                         # Project documentation & local setup
```

