# Bank Management System

Full-stack bank management system built with Spring Boot, MongoDB Atlas, and React.

## Features

- Create customer bank accounts
- View all accounts and total balances
- Deposit, withdraw, and transfer money
- Store account and transaction records in MongoDB
- React dashboard with configurable API URL

## Project Structure

```text
backend/   Spring Boot REST API
frontend/  React + Vite client
```

## Prerequisites

Before running the application, ensure you have the following installed:
- **Java 17** or higher
- **Maven** (for building the backend)
- **Node.js 18+** and **npm** (for the frontend)
- **MongoDB Atlas** account (or local MongoDB server)

## Backend Setup

1. **Navigate to the backend directory:**
   ```powershell
   cd backend
   ```

2. **Configure MongoDB:**
   - Create a MongoDB Atlas cluster.
   - Set your MongoDB connection string in the environment, or copy `.env.example` if available.
   ```powershell
   $env:MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bank_management?retryWrites=true&w=majority"
   ```
   *Note: If `MONGODB_URI` is not set, the app will default to a local MongoDB instance at `mongodb://localhost:27017/bank_management`.*

3. **Install dependencies and start the Spring Boot server:**
   ```powershell
   mvn clean install
   mvn spring-boot:run
   ```
   The backend API will run at `http://localhost:8080/api`.

## Frontend Setup

1. **Navigate to the frontend directory:**
   ```powershell
   cd frontend
   ```

2. **Configure the Environment:**
   - The application connects to `http://localhost:8080/api` by default.
   - If your API is hosted elsewhere, configure the environment variable:
   ```powershell
   $env:VITE_API_BASE_URL="http://localhost:8080/api"
   ```

3. **Install dependencies:**
   ```powershell
   npm install
   ```

4. **Start the Development Server:**
   ```powershell
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Main API Endpoints

- `GET /api/accounts`
- `POST /api/accounts`
- `PUT /api/accounts/{id}`
- `DELETE /api/accounts/{id}`
- `POST /api/accounts/{id}/deposit`
- `POST /api/accounts/{id}/withdraw`
- `POST /api/transfers`
- `GET /api/transactions/recent`
