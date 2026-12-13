# Sweety – Blood Glucose Tracker

Sweety is a full-stack web application that helps users record, monitor, and manage their blood glucose readings. It provides daily and monthly reports, glucose trend visualizations, and notifications to help users track their readings conveniently.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Refresh token management.
- Forgot password and OTP-based password reset.
- Protected routes and user-specific data access.

### Glucose Readings
- Add, view, update, and delete glucose readings.
- Record glucose values in mg/dL.
- Four daily time slots:
  - Morning
  - After Breakfast
  - After Lunch
  - After Dinner
- Reading date and time are automatically assigned by the application.
- Input validation (40–600 mg/dL).
- Prevent duplicate readings for the same user, date, and time slot.
- Maximum of four readings per user per day.
- Paginated reading history with loading on scroll.

### Dashboard and Reports
- Glucose overview and summary statistics.
- Recent readings and weekly summary.
- Daily reports showing readings for the current day.
- Month-to-date reports covering the first day of the current month through today.
- Monthly reports for the previous calendar month.
- Highest, lowest, and average glucose values.
- Total number of readings in each report.
- Empty-state messages when no readings are available.
- Empty report statistics display zero values.
- Glucose trend charts using Recharts.

### Notifications
- Notifications when readings are added, updated, or deleted.
- Unread notification count.
- Mark individual or all notifications as read.
- Delete notifications.

### Profile Management
- View and update profile information.
- Update name and phone number.

## Screenshots

### Home Page
![Sweety Home Page](./frontend/public/homePage.png)

### Dashboard
![Sweety Dashboard](./frontend/public/dashboard.png)

### Add Readings
![Sweety Add Readings](./frontend/public/addReadings.png)

### Reports
![Sweety Reports](./frontend/public/reports.png)

## Project Demo Video

Watch the complete walkthrough of Sweety to explore its features and functionality.

[▶ Watch Sweety Project Demo](https://drive.google.com/file/d/1G8KOl0hCqZDDkRJd-M36lXHPWYkYGeWq/view?usp=sharing)

**For a better viewing experience, play the demo video at 1.5x speed.**

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (Neon) |
| Authentication | JWT, bcrypt |
| API Requests | Axios |
| Validation | Zod |
| Charts | Recharts |
| Email | Resend |

## Project Structure

```text
sweety/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── screenshots/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── database/
│   └── schema.sql
│
└── README.md
```

## Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Paramasivan2005/Blood-Glucose-Tracker.git
cd Blood-Glucose-Tracker
```

### 2. Set up the database

Create a PostgreSQL database:

```sql
CREATE DATABASE sweety;
```

Execute the SQL script in `database/schema.sql` against the newly created database to create the required tables and indexes.

### 3. Configure the backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/sweety
PORT=5000
CLIENT_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

NODE_ENV=development

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender_email
```

Replace the placeholder values with your own configuration.

Start the backend:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`.

### 4. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.

## Demo Credentials

The seed script creates a demo account with sample glucose readings.

| Field | Value |
|---|---|
| Email | demo@sweety.com |
| Password | Demo@12345 |

To create the demo account, run:

```bash
cd backend
npm run seed
```

The seed script avoids duplicating the demo user and sample readings when run again.

## Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start backend in development mode |
| `npm run seed` | Insert demo user and sample readings |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start development server |

## Environment Variables

Do not commit actual `.env` files or API secrets to GitHub.

Create `.env.example` files with placeholder values so other developers can configure their environments.

## Assumptions

- Glucose readings are recorded in mg/dL.
- Each user can record a maximum of four readings per day, one for each predefined time slot.
- Reading date and time are automatically assigned by the application.
- Each reading belongs to the authenticated user.
- Glucose values must be whole numbers between 40 and 600 mg/dL.
- Duplicate readings for the same user, date, and time slot are not allowed.
- Empty reports display a friendly message, with zero values for summary statistics.

## Future Improvements

- Add more detailed glucose analytics and visualizations.
- Introduce doctor and healthcare-provider access.
- Add configurable glucose reminders.
- Improve automated testing coverage.
- Add Docker-based deployment support.

## Author

**Paramasivan A**

GitHub: [Paramasivan2005](https://github.com/Paramasivan2005)