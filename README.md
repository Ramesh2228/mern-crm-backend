# 🚀 MERN CRM Backend API

This is the backend service for the MERN CRM Application.

It provides authentication, contact management, activity logging, and secure API access using JWT.

---

## 🌐 Live API

Base URL:
https://mern-crm-backend-jxmt.onrender.com

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (Access + Refresh Tokens)
- Express Rate Limit
- CORS
- Render (Deployment)

---

## 🔐 Features

- User Signup
- User Login
- JWT Authentication
- Refresh Token Flow
- Rate Limiting on Login (3 attempts per 10 minutes)
- Protected Routes
- Contact CRUD Operations
- Pagination & Search
- Activity Logs (Create / Update / Delete)
- Production Deployment Ready

---

## 🏗 Architecture

Frontend (React)
        ↓
Backend (Express REST API)
        ↓
MongoDB Atlas

- Access tokens are used for authentication.
- Refresh tokens are stored securely in the database.
- Activity logs are maintained for audit tracking.

---

## 📦 Local Setup

### 1️⃣ Clone Repository

git clone https://github.com/Ramesh2228/mern-crm-backend.git  
cd mern-crm-backend  

---

### 2️⃣ Install Dependencies

npm install

---

### 3️⃣ Create Environment File

Create `.env` in root directory:

PORT=5000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  
JWT_REFRESH_SECRET=your_refresh_secret  
CLIENT_URL=http://localhost:3000  

---

### 4️⃣ Run Server

Development:
npm run dev  

Production:
npm start  

---

## 📬 API Endpoints

### Authentication
POST /api/auth/signup  
POST /api/auth/login  
POST /api/auth/refresh  

### Contacts
GET /api/contacts?page=1&limit=10  
POST /api/contacts  
PUT /api/contacts/:id  
DELETE /api/contacts/:id  

### Activity Logs
GET /api/activities  

---

## 🔑 Authentication Header

Authorization: Bearer <access_token>

---

## 🚀 Deployment

Backend is deployed on Render.

Environment variables are configured in the Render dashboard.

---

## 📄 API Documentation

Postman Collection is included in the repository.
