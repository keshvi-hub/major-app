# Quick Start Guide

## Setup & Run

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# Or check if it's already running
```

### 3. Start Backend Server
```bash
npm run dev
```

The server will start on http://localhost:3000

## Testing Login with OTP

### Development Mode (Default)
1. Start the backend server
2. Try to login from the frontend
3. Check the **backend console** for output like this:

```
========================================
📧 TEST EMAIL SENT (Ethereal)
========================================
To: user@example.com
OTP: 123456
Preview URL: https://ethereal.email/message/xxxxx
========================================
```

4. Copy the OTP from console (or click the Preview URL to see the email)
5. Enter the OTP in the frontend to complete login

### Production Mode (Real Gmail)
1. Follow the setup in `EMAIL_SETUP.md` to configure Gmail
2. Restart the backend server
3. OTP will be sent to the user's actual email address

## API Endpoints

### User Routes (http://localhost:3000/api)
- POST `/register` - Register new user
- POST `/login` - Direct login (not used currently)
- POST `/send-login-otp` - Send OTP to email
- POST `/verify-login-otp` - Verify OTP and login
- GET `/alluser` - Get all users

### Category Routes (http://localhost:3000/api/categories)
- GET `/` - Get all categories
- POST `/` - Add category
- GET `/:id` - Get category by ID
- PUT `/:id` - Update category
- DELETE `/:id` - Delete category

### Product Routes (http://localhost:3000/api/products)
- GET `/` - Get all products
- POST `/` - Add product (requires userId)
- GET `/:id` - Get product by ID
- PUT `/:id` - Update product
- DELETE `/:id` - Delete product

## Common Issues

### Issue: OTP not sending
**Solution**: Check backend console for errors. In development mode, the OTP will be printed in the console.

### Issue: "userId is required" when adding products
**Solution**: Make sure you're logged in. The userId is taken from sessionStorage after successful login.

### Issue: MongoDB connection error
**Solution**: Make sure MongoDB is installed and running on your system.
