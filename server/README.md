# Food Delivery Backend API

Backend API for food delivery application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login)
- Food items management
- Shopping cart functionality
- Order management
- Address management
- JWT-based authentication

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/fooddelivery
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

3. Make sure MongoDB is running on your system

4. Start the server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

### User Routes
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)

### Food Routes
- `GET /api/foods` - Get all foods (with filters: category, sort, search)
- `GET /api/foods/:id` - Get single food item
- `POST /api/foods` - Create food item (Protected/Admin)
- `PUT /api/foods/:id` - Update food item (Protected/Admin)
- `DELETE /api/foods/:id` - Delete food item (Protected/Admin)

### Cart Routes (All Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Order Routes (All Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin)

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Project Structure

```
server/
├── config/          # Configuration files
│   ├── database.js  # MongoDB connection
│   └── jwt.js      # JWT utilities
├── controllers/     # Route controllers
│   ├── userController.js
│   ├── foodController.js
│   ├── cartController.js
│   └── orderController.js
├── middleware/      # Custom middleware
│   ├── auth.js     # Authentication middleware
│   └── errorHandler.js
├── models/         # Mongoose models
│   ├── User.js
│   ├── Food.js
│   ├── Cart.js
│   └── Order.js
├── routes/         # API routes
│   ├── userRoutes.js
│   ├── foodRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
├── .env.example    # Environment variables example
├── .gitignore
├── package.json
├── server.js       # Entry point
└── README.md
```

## Response Format

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error message"
}
```

