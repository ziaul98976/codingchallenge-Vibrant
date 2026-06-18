# FullStack Store Ratings App

This project is a FullStack application built as part of the Intern Coding Challenge. It allows normal users to register, view stores, and submit ratings (1 to 5 stars). Store Owners can view metrics on their stores, and System Administrators can manage users and stores across the entire platform.

## Features & Roles

1. **System Administrator**
   - Can add new stores, users, and admin users.
   - Access to a dashboard displaying total users, stores, and ratings.
   - Can view a complete list of stores and users with advanced sorting and filtering.

2. **Store Owner**
   - Has access to an Owner Dashboard displaying the average rating for their store.
   - Can view a list of users who have submitted ratings for their store.

3. **Normal User**
   - Can sign up and log in.
   - Can view a list of all registered stores.
   - Can submit, view, and modify personal ratings for any store.

## Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Frontend**: React.js (Vite), React Router
- **Authentication**: JWT & bcrypt

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL Database Server

### 1. Backend Setup
Navigate to the backend directory:
```bash
cd backend
```
Install dependencies:
```bash
npm install
```
Create a `.env` file in the `backend` directory with your PostgreSQL connection string:
```env
PORT=5000
DATABASE_URL="postgresql://username:password@localhost:5432/coding_challenge?schema=public"
JWT_SECRET="your_secret_key"
```
Run Prisma database migrations to create the tables:
```bash
npx prisma db push
```
Start the development server:
```bash
npm run dev
```
*(The backend will run on `http://localhost:5000`)*

### 2. Frontend Setup
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```
Install dependencies:
```bash
npm install
```
Start the frontend application:
```bash
npm run dev
```
*(The frontend will be accessible at `http://localhost:5173`)*

---

## 🔑 Test Credentials

To help review the project, the following test accounts can be used to explore the different dashboards. 

### System Administrator
- **Email:** `admin@test.com`
- **Password:** `Password123!`

*(Note: Normal users and Store Owners can be easily created using the "Register" page on the frontend, or by the Admin user through the Admin Dashboard.)*
