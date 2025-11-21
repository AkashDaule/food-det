# 🍕 Tomato Food Delivery App

A full-stack food delivery application built with React (TypeScript) frontend and Node.js (Express) backend with MongoDB database.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Database Setup](#database-setup)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- 🍔 **Food Catalog**: Browse 32+ food items across 8 categories
- 🔍 **Search & Filter**: Search foods by name, filter by category, sort by price
- 🛒 **Shopping Cart**: Add, update, and remove items from cart
- 💳 **Payment Integration**: UPI payment with Razorpay QR code and Cash on Delivery
- 👤 **User Authentication**: Register, login, and profile management
- 📍 **Address Management**: Save and manage delivery addresses
- 📦 **Order Management**: Place orders and view order history
- 💰 **Dynamic Pricing**: Configurable delivery fee from database
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile

## 🛠 Tech Stack

### Frontend
- React 18 with TypeScript
- React Router DOM
- Context API (State Management)
- Axios (API calls)
- CSS3 (Responsive Design)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- QR Code Generation

### Database
- MongoDB

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** (comes with Node.js)

### 1. Install Frontend Dependencies

```bash
cd client
npm install
```

### 2. Install Backend Dependencies

```bash
cd ../server
npm install
```

## ⚙️ Environment Setup

### Frontend Environment Variables

Create a `.env` file in the `client` folder:

```bash
cd client
```

Create `.env` file with:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_UPI_ID=razorpay.me/@kiransanjaytarate
```

### Backend Environment Variables

Create a `.env` file in the `server` folder:

```bash
cd server
```

Create `.env` file with:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/fooddelivery

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Razorpay UPI ID
RAZORPAY_UPI_ID=razorpay.me/@kiransanjaytarate
```

## 🏃 Running the Application

### Step 1: Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# MongoDB should be running as a service
# Or start manually:
mongod
```

**macOS/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
# Or
mongod
```

### Step 2: Start the Backend Server

Open a terminal and navigate to the server directory:

```bash
cd server
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB
✅ Food data already exists (32 items)
✅ Delivery fee already exists
✅ Database seeding check completed
🚀 Server is running on port 5000
```

**Note:** The server automatically seeds the database with food items and delivery fee on first run if the database is empty.

### Step 3: Start the Frontend Client

Open a **new terminal** and navigate to the client directory:

```bash
cd client
npm start
```

The React app will open automatically in your browser at `http://localhost:3000`

## 📁 Project Structure

```
food-det-main/
├── client/                 # React Frontend
│   ├── public/           # Static files
│   ├── src/
│   │   ├── assets/       # Images and assets
│   │   ├── Components/    # React components
│   │   ├── Context/      # Context providers
│   │   ├── Pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── utils/        # Utility functions
│   │   └── config/       # Configuration
│   ├── package.json
│   └── .env
│
├── server/                # Node.js Backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   ├── scripts/          # Seed scripts
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)

### Foods
- `GET /api/foods` - Get all foods (with filters: category, sort, search)
- `GET /api/foods/:id` - Get single food item

### Cart
- `GET /api/cart` - Get user's cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:itemId` - Update cart item quantity (Protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders` - Get user's orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)

### Payments
- `POST /api/payments/create` - Create payment request (Protected)
- `POST /api/payments/verify/:paymentId` - Verify payment (Protected)
- `GET /api/payments/:paymentId` - Get payment status (Protected)

### Delivery Fee
- `GET /api/delivery-fee` - Get active delivery fee

## 🗄 Database Setup

### Automatic Seeding

The server automatically seeds the database when you start it:

- **Food Items**: 32 food items across 8 categories
- **Delivery Fee**: Default ₹40 delivery fee

### Manual Seeding

To manually seed/reseed the database:

```bash
cd server
npm run seed
```

This will:
- Clear existing food data
- Insert all 32 food items
- Create default delivery fee (if not exists)

## 🎯 Usage Guide

### 1. Register/Login
- Click "sign in" button in navbar
- Register with your details and address
- Login with email and password

### 2. Browse Foods
- Browse food items on the home page
- Use search bar to find specific foods
- Filter by category using chips
- Sort by price (Low to High / High to Low)

### 3. Add to Cart
- Click the "+" icon on any food item
- View cart by clicking basket icon
- Adjust quantities or remove items

### 4. Place Order
- Go to cart and click "Proceed to checkout"
- Select payment method:
  - **Cash on Delivery**: Pay when delivered
  - **UPI**: Scan QR code and verify payment
- Complete payment verification
- Place order

### 5. View Orders
- Go to Profile section
- View order history

## 🐛 Troubleshooting

### MongoDB Connection Error

**Problem:** `❌ MongoDB connection error`

**Solution:**
1. Ensure MongoDB is running:
   ```bash
   # Check MongoDB status
   mongod --version
   ```
2. Check MongoDB URI in `server/.env`
3. Verify MongoDB is accessible on `localhost:27017`

### Port Already in Use

**Problem:** `Port 5000 is already in use`

**Solution:**
1. Change PORT in `server/.env`
2. Update `REACT_APP_API_URL` in `client/.env` accordingly
3. Or kill the process using port 5000:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -ti:5000 | xargs kill
   ```

### Frontend Can't Connect to Backend

**Problem:** API calls failing

**Solution:**
1. Verify backend is running on port 5000
2. Check `REACT_APP_API_URL` in `client/.env`
3. Check CORS settings in `server/.env`
4. Check browser console for errors

### QR Code Not Scanning

**Problem:** PhonePe/GPay can't scan QR code

**Solution:**
- The static QR code image is used from `client/src/assets/QrCode.jpeg`
- Ensure the QR code image is valid and readable
- Try scanning with different UPI apps

### Database Seeding Issues

**Problem:** Food items not showing

**Solution:**
1. Check MongoDB connection
2. Run manual seed:
   ```bash
   cd server
   npm run seed
   ```
3. Check server console for errors

## 📝 Available Scripts

### Frontend (client/)
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

### Backend (server/)
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database manually

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Use strong passwords
- Keep `.env` files secure (don't commit to git)
- Use HTTPS in production

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review server and client console logs
3. Verify environment variables are set correctly

## 🎉 You're All Set!

Your food delivery app is ready to use. Start both servers and enjoy ordering food! 🍕

---

**Happy Coding! 🚀**

