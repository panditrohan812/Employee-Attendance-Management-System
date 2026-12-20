# Employee Attendance Management System

A RESTful backend application designed to manage faculty attendance efficiently using **Node.js, Express.js, and MongoDB**. The system provides secure faculty registration, authentication, and daily attendance management through REST APIs.

---

## Project Overview

The Employee Attendance Management System is a college lab project developed to simplify the process of recording and managing faculty attendance.

It allows faculty members to create an account, log in securely, mark their daily attendance, and retrieve attendance records for specific dates.

The application uses JWT-based authentication to protect private API endpoints and bcryptjs to securely hash passwords.

## Key Features

- **Faculty Registration:** Register new faculty members with their details.
- **Secure Login:** Authenticate faculty using email and password.
- **Password Hashing:** Hash passwords using bcryptjs before storing them.
- **JWT Authentication:** Protect private routes using JSON Web Tokens.
- **Faculty Profile:** Retrieve the authenticated faculty member's profile.
- **Mark Attendance:** Record daily attendance as Present or Absent.
- **Today's Attendance:** Retrieve attendance records for the current date.
- **Date-wise Attendance:** Search attendance records using a specific date.
- **Duplicate Prevention:** Prevent multiple attendance records for the same faculty member on the same date.

## Technology Stack

| Technology           | Purpose                         |
| -------------------- | ------------------------------- |
| Node.js              | JavaScript runtime environment  |
| Express.js           | Backend web framework           |
| MongoDB              | NoSQL database                  |
| Mongoose             | MongoDB object modeling         |
| bcryptjs             | Password hashing                |
| JSON Web Token (JWT) | User authentication             |
| dotenv               | Environment variable management |
| Postman              | API testing                     |

## Project Structure

```text
Employee-Attendance-Management-System/
│
├── models/
│   ├── Faculty.js
│   └── Attendance.js
│
├── middleware/
│   └── auth.js
│
├── .env
├── .gitignore
├── server.js
├── package.json
└── package-lock.json
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/panditrohan812/Employee-Attendance-Management-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Employee-Attendance-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/EmployeeAttendanceDB
JWT_SECRET=your_long_random_secret
```

**Important:** Replace the JWT secret placeholder with your own secure random secret. Never upload your actual `.env` file to GitHub.

### 5. Start MongoDB

Make sure MongoDB is installed and running on your local machine.

You can use MongoDB Compass to view and manage your database.

### 6. Run the Application

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The server will start at:

`http://localhost:5000`

If the connection is successful, the terminal displays:

```text
MongoDB Connected Successfully
Server running on port 5000
```

---

## API Documentation

Base URL:

`http://localhost:5000`

### 1. General API

| Method | Endpoint | Description      |
| ------ | -------- | ---------------- |
| GET    | `/`      | Check API status |

### 2. Faculty APIs

| Method | Endpoint                | Description                   | Access    |
| ------ | ----------------------- | ----------------------------- | --------- |
| POST   | `/api/faculty/register` | Register a new faculty member | Public    |
| POST   | `/api/faculty/login`    | Login faculty                 | Public    |
| GET    | `/api/faculty/profile`  | Get faculty profile           | Protected |

### 3. Attendance APIs

| Method | Endpoint                     | Description            | Access    |
| ------ | ---------------------------- | ---------------------- | --------- |
| POST   | `/api/attendance/mark`       | Mark daily attendance  | Protected |
| GET    | `/api/attendance/today`      | Get today's attendance | Protected |
| GET    | `/api/attendance/date/:date` | Get attendance by date | Protected |

### Authentication

Protected endpoints require a valid JWT token.

Add the following header in Postman:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

The login API returns the token after successful authentication.

---

## Database Structure

The application uses MongoDB with the database name:

`EmployeeAttendanceDB`

### Collections

**1. Faculty**

Stores faculty account information:

- Name
- Email
- Password (hashed)

**2. Attendance**

Stores faculty attendance information:

- Faculty ID
- Date
- Status (Present / Absent)

Each attendance record is linked to a faculty member through the Faculty ID.

## Security Implementation

- Passwords are hashed using bcryptjs.
- JWT tokens are used to authenticate protected routes.
- Sensitive configuration values are stored in environment variables.
- The `.env` file and `node_modules` directory are excluded using `.gitignore`.
- Duplicate attendance records for the same faculty member and date are prevented.

## Testing

The REST API endpoints are tested using **Postman**.

MongoDB Compass is used to verify stored faculty details and attendance records.

## Future Enhancements

- Admin login and management.
- Monthly attendance reports.
- Attendance statistics and summaries.
- Frontend integration.
- Export attendance reports.
