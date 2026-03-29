# 🏡 Nestara — Premium Accommodation Booking Platform

<div align="center">

![Nestara Banner](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&h=300&fit=crop)

**Discover your dream stay across Indonesia**

[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express.js-4-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)

[Live Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

</div>

---

## ✨ Overview

**Nestara** is a modern, full-stack accommodation booking platform built for the Indonesian travel market. From luxurious beachfront villas in Bali to heritage hotels in Yogyakarta, Nestara provides a seamless booking experience with a beautiful, responsive interface.

This project features a **React 19** frontend powered by **Vite**, connected to a robust **Express.js** backend with **Prisma ORM** and **PostgreSQL (Neon Cloud)**.

---

## 🎯 Key Features

### 🏠 Guest Features
- 🔍 **Smart Search** — Search properties by city, category, dates, and guest count
- 🏨 **Property Details** — Image galleries, room types, amenities, reviews, and location maps
- 📅 **Real-time Availability** — Live room availability checking with date-based pricing
- 💳 **Booking Flow** — Complete booking with guest info, promo codes, and payment simulation
- ❤️ **Wishlist** — Save favorite properties for later
- ⭐ **Reviews** — Write and read guest reviews with category ratings
- 🔔 **Notifications** — Stay updated on booking status changes

### 🏢 Owner Features
- 📝 **Property Registration** — Multi-step form to list new properties (5 detailed steps)
- 🛏️ **Room Management** — Add multiple room types with pricing, capacity, and amenities
- 📊 **Dashboard** — View bookings, reviews, and property performance

### 🔒 Security & Auth
- 🔐 **JWT Authentication** — Access + Refresh token rotation
- 📧 **Email OTP Verification** — Secure account registration
- 🛡️ **Rate Limiting** — Protection against brute force attacks
- 🔒 **Helmet.js** — HTTP security headers

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router 7, Tailwind CSS 4 |
| **Backend** | Node.js 22, Express.js 4, Prisma 5 ORM |
| **Database** | PostgreSQL 17 (Neon Serverless) |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Validation** | Zod schema validation |
| **Scheduling** | node-cron (booking expiry jobs) |
| **API Client** | Axios with interceptors |
| **Icons** | Lucide React |
| **Fonts** | Playfair Display, Plus Jakarta Sans (Google Fonts) |

---

## 📁 Project Structure

```
nestara/
├── src/                          # Frontend (React + Vite)
│   ├── components/
│   │   ├── cards/                # PropertyCard, etc.
│   │   ├── search/               # SearchBar, Filters
│   │   └── shared/               # Navbar, Footer, Toast
│   ├── context/
│   │   └── AppContext.jsx        # Global state management
│   ├── data/
│   │   └── mockData.js           # Fallback mock data
│   ├── pages/
│   │   ├── auth/                 # Login, Register, Forgot Password
│   │   ├── dashboard/            # User Dashboard, Bookings, Wishlist
│   │   ├── HomePage.jsx
│   │   ├── SearchPage.jsx
│   │   ├── PropertyDetailPage.jsx
│   │   ├── BookingPage.jsx
│   │   └── RegisterPropertyPage.jsx
│   ├── services/
│   │   └── api.js                # Axios instance with JWT interceptors
│   └── utils/
│       └── format.js             # Currency & date formatters
│
├── nestara-backend/              # Backend (Express + Prisma)
│   ├── prisma/
│   │   ├── schema.prisma         # Database schema (15+ models)
│   │   └── seed.js               # Database seeding script
│   ├── src/
│   │   ├── middleware/            # auth, role, validate, errorHandler
│   │   ├── modules/
│   │   │   ├── auth/             # Register, Login, OTP, JWT
│   │   │   ├── property/         # Search, Detail, Availability
│   │   │   ├── booking/          # Create, Pay, Cancel
│   │   │   ├── user/             # Profile, Wishlists, Bookings
│   │   │   ├── review/           # CRUD Reviews
│   │   │   ├── owner/            # Property Registration
│   │   │   └── city/             # City lookup
│   │   ├── jobs/                 # Background cron jobs
│   │   ├── utils/                # Response helpers, crypto
│   │   ├── app.js                # Express app setup
│   │   └── server.js             # Server entry point
│   └── .env                      # Environment variables (not committed)
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x ([Download](https://nodejs.org/))
- **npm** ≥ 9.x (comes with Node.js)
- **PostgreSQL** database (we use [Neon](https://neon.tech/) — free cloud PostgreSQL)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/nestara-booking.git
cd nestara-booking
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd nestara-backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside `nestara-backend/`:

```env
# Database (get from Neon Console)
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"

# JWT Secrets (generate your own random strings)
JWT_ACCESS_SECRET=your_super_secret_access_key_here
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here
JWT_ACCESS_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=30d

# App
NODE_ENV=development
PORT=3002
CORS_ORIGINS=http://localhost:5173
```

### 5. Setup Database

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Seed the database with sample data
npx prisma db seed
```

### 6. Start Development Servers

**Terminal 1 — Backend (Port 3002):**
```bash
cd nestara-backend
npm run dev
```

**Terminal 2 — Frontend (Port 5173):**
```bash
# from project root
npm run dev
```

### 7. Open in Browser

Navigate to **http://localhost:5173** 🎉

### Test Accounts

| Role | Email | Password |
|---|---|---|
| Guest | `andi@email.com` | `password123` |
| Owner | `owner@nestara.id` | `owner123` |
| Admin | `admin@nestara.id` | `admin123` |

---

## 📸 Screenshots

<div align="center">

| Homepage | Search |
|---|---|
| ![Home](https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop) | ![Search](https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=250&fit=crop) |

| Property Detail | Booking |
|---|---|
| ![Detail](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop) | ![Booking](https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop) |

</div>

---

## 🗄️ Database Schema

The database consists of **15+ models** including:

- `User` — Authentication, membership levels, points system
- `Property` — Listings with categories, cities, policies
- `RoomType` — Room variants with pricing and capacity
- `RoomAvailability` — Daily availability and dynamic pricing
- `Booking` — Full booking lifecycle management
- `Payment` — Payment gateway integration (Midtrans-ready)
- `Review` — Multi-category rating system
- `Promotion` — Promo codes with complex rules
- `Notification` — In-app notification system

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/verify-email` | Verify OTP code |
| `POST` | `/api/auth/login` | Login |
| `POST` | `/api/auth/refresh` | Refresh access token |

### Properties
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/properties` | Search & filter properties |
| `GET` | `/api/properties/:slug` | Get property details |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/bookings/check-availability` | Check room availability |
| `POST` | `/api/bookings` | Create booking |
| `POST` | `/api/bookings/:id/pay` | Initiate payment |
| `POST` | `/api/bookings/:id/cancel` | Cancel booking |

### Owner
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/owner/properties` | Register new property |
| `GET` | `/api/owner/properties` | List my properties |

---

## 📄 License

This project is developed as a **university coursework project** and is available for educational purposes.

---

## 👨‍💻 Author

**Ghilman** — Computer Science Student

---

<div align="center">

Made with ❤️ in Indonesia 🇮🇩

</div>
