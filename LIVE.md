# 🚀 Jewellery E-Commerce - Complete Live Deployment Guide (Vercel)

Ye guide aapke poore project (**Backend**, **Frontend**, aur **Admin Panel**) ko GitHub aur **Vercel** par live karne ke liye ready kiya gaya hai.

---

## 📁 Project Structure

Aapka project ek Monorepo structure me ready hai:
1. **`backend/`** → **Next.js 16 (App Router + API Routes + Prisma + PostgreSQL)**
2. **`frontend/`** → **React 19 + Vite (Customer Storefront)**
3. **`admin/`** → **React 19 + Vite (Admin Dashboard)**

---

## 🗄️ Aapka Neon Database Connection URL

Aapke Neon credentials ke mutabiq connection string:

```env
DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-snowy-rice-ayyvxkpi-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require"
```
*(Bas `YOUR_PASSWORD` ko apne real password se replace karein).*

### Database Schema Push (Run locally once):
Apne local system me backend folder me jakar database tables create karne ke liye run karein:
```bash
cd backend
npx prisma db push
```

---

## 🐙 GitHub par Project Upload karne ke Commands

Apne project root folder (`c:\Users\Admin\Desktop\jewellery-ecommerce`) me terminal khol kar ye commands run karein:

```bash
git init
git add .
git commit -m "feat: complete jewellery ecommerce monorepo"
git branch -M main
git remote add origin https://github.com/fourstacktechclient1-hub/jewellery.git
git push -u origin main
```

---

## 🛠️ Vercel Deployment Steps

Vercel par 3 alag-alag Projects banenge:

### 1️⃣ Backend Project Deploy Karein
1. [Vercel Dashboard](https://vercel.com/dashboard) par **"Add New..." -> "Project"** click karein.
2. Repository import karein: `fourstacktechclient1-hub/jewellery`.
3. **Settings**:
   - **Project Name:** `jewellery-backend`
   - **Framework Preset:** `Next.js`
   - **Root Directory:** Edit par click karke **`backend`** select karein.
4. **Environment Variables**:
   - `DATABASE_URL` = `postgresql://neondb_owner:YOUR_PASSWORD@ep-snowy-rice-ayyvxkpi-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require`
   - `JWT_SECRET` = `jewellery_secret_jwt_key_987654321`
   - `CLOUDINARY_CLOUD_NAME` = (Aapka Cloudinary Cloud Name)
   - `CLOUDINARY_API_KEY` = (Aapki API Key)
   - `CLOUDINARY_API_SECRET` = (Aapka API Secret)
5. **Deploy** par click karein.
6. Backend live hone ke baad URL copy karein (e.g. `https://jewellery-backend.vercel.app`).

---

### 2️⃣ Frontend (Customer Storefront) Deploy Karein
1. Vercel me **"Add New..." -> "Project"** par jayein.
2. Same repo `fourstacktechclient1-hub/jewellery` import karein.
3. **Settings**:
   - **Project Name:** `jewellery-frontend`
   - **Framework Preset:** `Vite`
   - **Root Directory:** Edit par click karke **`frontend`** select karein.
4. **Environment Variables**:
   - `VITE_API_URL` = `https://jewellery-backend.vercel.app` *(Backend ka live URL)*
5. **Deploy** par click karein.

---

### 3️⃣ Admin Dashboard Deploy Karein
1. Vercel me **"Add New..." -> "Project"** par jayein.
2. Same repo `fourstacktechclient1-hub/jewellery` import karein.
3. **Settings**:
   - **Project Name:** `jewellery-admin`
   - **Framework Preset:** `Vite`
   - **Root Directory:** Edit par click karke **`admin`** select karein.
4. **Environment Variables**:
   - `VITE_API_URL` = `https://jewellery-backend.vercel.app`
5. **Deploy** par click karein.

---

## ⚡ Project me kiye gaye zaroori updates:
✅ Root `.gitignore` add kiya (Sensitive `.env` aur heavy `node_modules` git me nahi jayenge).  
✅ Backend `next.config.ts` me CORS headers configure kiye.  
✅ Backend `package.json` me `"prisma generate && next build"` set kiya.  
✅ Frontend & Admin me `vercel.json` SPA routing support ke liye add kiya.  
✅ Frontend `main.tsx` me `VITE_API_URL` dynamically backend connect karne ke liye enable kiya.