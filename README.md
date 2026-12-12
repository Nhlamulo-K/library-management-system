# Library Management System

A full-stack Library Management System that allows patrons to browse books, manage reading lists, submit borrowing requests and book library spaces. Librarians can manage library resources.

## Live Application

- **Frontend:** https://library-management-client-seven-delta.vercel.app/
- **Backend API:** https://library-management-api-5y1k.onrender.com

## Features

### Books
- Browse available books.
- Search books by title or author.
- Filter books by genre.
- View individual book details.
- Pagination for book listings.
- Librarians can create, update and delete books.

### Authentication and Authorisation
- Patron registration and login.
- Separate librarian registration.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control for patrons and librarians.

### Reading List
- Add books to a personal reading list.
- Remove books from the reading list.
- Reading list persists using browser local storage.

### Borrow Requests
- Patrons can submit book borrowing requests.
- View personal borrowing requests.
- Borrowing period of 14 days.
- Late return fines calculated at R5 per day.
- Librarians can manage borrowing requests.

### Space Bookings
- View available library spaces.
- Book a space for a selected date and time.
- Prevent overlapping bookings.
- View and cancel personal bookings.

### Genres
- View available book genres.
- Librarians can manage genres.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

**Backend**
- Node.js
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT
- bcrypt

**Testing**
- Vitest
- Supertest
- NestJS Testing utilities

**Deployment**
- Vercel (frontend)
- Render (backend)
- Neon (PostgreSQL database)

## Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   ├── src/
│   ├── test/
│   └── package.json
│
├── client/
│   ├── src/
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running the project locally, install:

- Node.js and npm
- PostgreSQL database
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Nhlamulo-K/library-management-system.git
```

Navigate into the project:

```bash
cd library-management-system
```

### 2. Set up the backend

Navigate into the API directory:

```bash
cd api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `api` directory:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Seed the database:

```bash
npx prisma db seed
```

Start the backend development server:

```bash
npm run start:dev
```

The backend will run locally at:

`http://localhost:3000`

### 3. Set up the frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

Vite will provide a local URL, usually:

`http://localhost:5173`

## Running Tests

Run the following commands from the `api` directory.

### Unit tests

```bash
npm test -- --run
```

### End-to-end tests

```bash
npm run test:e2e
```

### Backend production build

```bash
npm run build
```

### Frontend production build

Run from the `client` directory:

```bash
npm run build
```

## Deployment

The application is deployed using:

- **Vercel:** React frontend.
- **Render:** NestJS backend.
- **Neon:** PostgreSQL database.

The frontend communicates with the deployed backend using the `VITE_API_URL` environment variable.

The backend uses `DATABASE_URL` and `JWT_SECRET` environment variables.

## Author

Developed as a full-stack software development project using React, TypeScript, NestJS, Prisma and PostgreSQL.
