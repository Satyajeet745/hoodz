# 🧥 Hoodz — Hoodie E-Commerce Website

**Hoodz** is a modern e-commerce website designed for selling stylish, comfortable, and affordable hoodies online. The platform provides customers with a simple shopping experience, from browsing hoodies to placing orders.

## 🚀 Features

* 🛍️ **Browse Hoodies** — Explore different hoodie designs and collections.
* 🔍 **Product Search** — Quickly find your preferred hoodie.
* 🏷️ **Product Details** — View product images, prices, descriptions, sizes, and other details.
* 🛒 **Shopping Cart** — Add, remove, and manage products before checkout.
* 👤 **User Authentication** — Secure registration and login functionality.
* 📦 **Order Management** — Customers can place and track their orders.
* 💳 **Online Payment** — Supports online payment integration.
* 📱 **Responsive Design** — Works across desktop, tablet, and mobile devices.
* 🔐 **Secure Backend** — Handles authentication, products, users, and orders.
* 🧑‍💼 **Admin Management** — Manage products, orders, and users from the backend.

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* React.js *(if applicable)*

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication & Security

* JWT Authentication
* Password Hashing
* Environment Variables

### Deployment

* Vercel — Frontend
* Render — Backend

## 📂 Project Structure

```text
Hoodz/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── components/
│   ├── pages/
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── ...
│
├── .gitignore
├── README.md
└── package.json
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/hoodz.git
cd hoodz
```

### 2. Install Dependencies

For the frontend:

```bash
cd frontend
npm install
```

For the backend:

```bash
cd ../backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add other required payment or API credentials if your project uses them.

### 4. Run the Backend

```bash
npm run dev
```

### 5. Run the Frontend

```bash
cd frontend
npm start
```

The application will then be available locally.

## 🛒 How It Works

```text
User
  ↓
Browse Hoodies
  ↓
View Product Details
  ↓
Add to Cart
  ↓
Login / Register
  ↓
Checkout
  ↓
Payment
  ↓
Order Confirmation
  ↓
Order Tracking
```

## 🎯 Project Objectives

The main objectives of Hoodz are:

1. To create a user-friendly online platform for purchasing hoodies.
2. To provide customers with an easy and secure shopping experience.
3. To implement product, cart, user, and order management.
4. To provide secure authentication and payment functionality.
5. To build a responsive e-commerce platform that works on different devices.

## 🔮 Future Enhancements

* ⭐ Product reviews and ratings
* ❤️ Wishlist functionality
* 🎁 Discount coupons
* 📧 Email order notifications
* 🚚 Advanced order tracking
* 🤖 AI-based hoodie recommendations
* 📊 Advanced admin analytics
* 🔔 Stock availability notifications

## 👨‍💻 Author

**Satyajit Kahandal**

B.E. Artificial Intelligence & Data Science

## 📄 License

This project is created for educational and development purposes.
