# Speedo Backend API

A professional REST API built using **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication**.

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* Zod
* Axios
* dotenv

---

# Features

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Password Hashing
* Zod Validation
* MongoDB Integration
* Random User API Integration
* Repository-Service Architecture
* Global Error Handling

---

# Project Structure

```
backend
│
├── src
│   ├── config
│   ├── controllers
│   ├── helpers
│   ├── middlewares
│   ├── models
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── utils
│   ├── validations
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

# Installation

Clone the repository.

```bash
git clone <repository-url>
```

Move to backend folder.

```bash
cd backend
```

Install dependencies.

```bash
yarn install
```

---

# Environment Variables

Create a `.env` file in the backend root.

```env
PORT=5000

NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/speedo

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000

RANDOM_USER_API=https://randomuser.me/api?results=30
```

---

# Run Project

Development

```bash
yarn dev
```

Production

```bash
yarn start
```

Server

```
http://localhost:5000
```

---

# API Endpoints

## Authentication

### Register

```
POST /api/auth/signup
```

Request

```json
{
  "name": "Pankaj Kumar",
  "email": "pankaj@gmail.com",
  "password": "Password123"
}
```

Response

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {}
}
```

---

### Login

```
POST /api/auth/login
```

Request

```json
{
  "email": "pankaj@gmail.com",
  "password": "Password123"
}
```

Response

```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "token": "JWT_TOKEN",
    "user": {
      "id": "...",
      "name": "Pankaj Kumar",
      "email": "pankaj@gmail.com"
    }
  }
}
```

---

## Users

### Get All Users

```
GET /api/users
```

Headers

```
Authorization: Bearer <JWT_TOKEN>
```

Response

```json
{
  "success": true,
  "message": "Users fetched successfully.",
  "data": []
}
```

---

# Authentication Flow

```
Signup

↓

MongoDB

↓

Login

↓

Generate JWT

↓

Frontend stores JWT

↓

Authorization Header

↓

Protected API

↓

Dashboard
```

---

# Random User Synchronization

When the `/api/users` endpoint is called:

1. Check whether the `RandomUser` collection is empty.
2. If empty:

   * Fetch 30 users from `https://randomuser.me/api?results=30`
   * Store them in MongoDB.
3. Return users from MongoDB.
4. On future requests, read directly from MongoDB instead of calling the external API again.

---

# Folder Responsibilities

| Folder       | Purpose                                              |
| ------------ | ---------------------------------------------------- |
| config       | Database, environment variables, Axios configuration |
| controllers  | Handle HTTP requests and responses                   |
| services     | Business logic                                       |
| repositories | Database queries                                     |
| models       | Mongoose schemas                                     |
| routes       | API endpoints                                        |
| validations  | Zod validation schemas                               |
| helpers      | External API helpers                                 |
| middlewares  | Authentication and error handling                    |
| utils        | JWT, hashing, constants, response helpers            |

---

# Design Decisions

* Layered architecture (Controller → Service → Repository).
* JWT authentication using Authorization header.
* Passwords are hashed with bcryptjs.
* Request validation is handled using Zod.
* Random users are fetched only once and cached in MongoDB.
* Global error handling middleware is used.
* Centralized application messages are stored in `constants.js`.

---

# Future Improvements

* Refresh Token support
* Role-based authorization
* Pagination
* Rate limiting
* Swagger API documentation
* Unit and integration tests
* Docker support

---

# Author

**Pankaj Kumar**

MERN Stack Developer
