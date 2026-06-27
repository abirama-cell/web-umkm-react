# UMKM Toko - Ayam Bakar Djokdja

A full-stack e-commerce web application for UMKM, featuring a React frontend and Node.js/Express backend with MySQL.

## Features
- Product catalog for customers.
- Shopping cart and checkout system.
- Order tracking by customer name.
- Admin dashboard for product management, order processing, and payment method configuration.
- QRIS payment support.

## Tech Stack
- **Frontend:** React, Vanilla CSS
- **Backend:** Node.js, Express
- **Database:** MySQL

---

## Setup Instructions

### 1. Database Setup
1. Open your MySQL management tool (e.g., XAMPP/phpMyAdmin).
2. Create a new database named `umkm_toko`.
3. Import the `database.sql` file provided in the root directory.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your local database credentials.
5. Start the backend server:
   ```bash
   npm start
   ```

### 3. Frontend Setup
1. Navigate to the `UTS_WEB_KEMITRAAN` directory:
   ```bash
   cd UTS_WEB_KEMITRAAN
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React application:
   ```bash
   npm start
   ```

---

## Deployment Note
To make this project public and usable by everyone:
1. Push this repository to GitHub.
2. For live deployment, consider using:
   - **Frontend:** Vercel or Netlify.
   - **Backend:** Render, Railway, or Heroku.
   - **Database:** Supabase (MySQL alternative) or a cloud MySQL provider.

---

## Authors
- Abirama Rizky Prayoga
