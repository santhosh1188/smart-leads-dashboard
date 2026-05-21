# Smart Leads Dashboard (MERN Stack)

A full-stack Lead Management Dashboard built using MongoDB, Express, React (Vite + TypeScript), and Node.js.

## Features

- **Authentication System:** JWT-based login/registration, role-based access control (Admin & Sales User).
- **Leads Management (CRUD):** Create, Read, Update, and Delete leads.
- **Advanced Filtering & Search:** Filter by Status, Source, search by Name or Email, and Sort (Latest/Oldest). Features debounced search.
- **Pagination:** Backend-driven pagination for optimized performance.
- **CSV Export:** Export filtered leads to a CSV file.
- **Responsive UI:** Clean, responsive design built with Tailwind CSS. Includes Dark Mode support.
- **Dockerized:** Ready to deploy with Docker and Docker Compose.
- **Soft Delete:** Leads are soft-deleted to preserve data integrity.
- **Postman Collection:** A fully configured Postman collection is included in the root directory for easy API testing.

## Tech Stack

### Frontend
- React.js (Vite)
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- Axios & React Router

### Backend
- Node.js & Express.js
- TypeScript
- MongoDB & Mongoose
- JWT (jsonwebtoken) & bcrypt

## Project Structure

```bash
smart-leads-dashboard/
├── backend/          # Node/Express API
│   ├── src/          # Source code (controllers, models, routes, etc.)
│   ├── Dockerfile
│   └── package.json
├── frontend/         # React/Vite App
│   ├── src/          # Components, pages, hooks, store
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml
```

## Setup Instructions

### 1. Local Development (Without Docker)

**Prerequisites:** Node.js v18+ and MongoDB instance.

**Backend Setup:**
```bash
cd backend
npm install
cp src/.env.example .env
# Edit .env with your MongoDB URI if needed
npm run dev
```

**Frontend Setup:**
```bash
cd frontend
npm install
# VITE_API_URL is defaulting to http://localhost:5000/api in axios.ts
npm run dev
# Vite will start the frontend on http://localhost:5173
```

### 2. Using Docker (Recommended)

Make sure you have Docker and Docker Compose installed.

```bash
docker-compose up --build
```
- Frontend will run on `http://localhost:5173`
- Backend API will run on `http://localhost:5000`
- MongoDB will run on `mongodb://localhost:27017`

## API Documentation

- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Authenticate user & get token
- `GET /api/auth/profile` - Get logged in user profile

- `GET /api/leads` - Get all leads (Supports queries: `page`, `limit`, `search`, `status`, `source`, `sort`)
- `POST /api/leads` - Create lead
- `GET /api/leads/:id` - Get single lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead (Admin only)
- `GET /api/leads/export/csv` - Export leads to CSV

## Default Credentials
When registering for the first time, you can register as either `Admin` or `Sales User`.

## Author
Santosh
