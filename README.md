# Task Management Application

A simple and responsive Task Management Application built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## Features

- User Registration and Login
- Secure Password Hashing
- JWT Authentication
- Add New Tasks
- View All Tasks
- Edit Existing Tasks
- Delete Tasks
- Update Task Status
- Responsive User Interface
- Protected Dashboard

## Technologies Used

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Authentication:** JWT, bcryptjs

## Project Structure

```text
Task-Management-App/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the backend:

```bash
npm run dev
```

6. Open the frontend using VS Code Live Server.

## API Endpoints

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |
| GET    | `/api/tasks`         | Get all tasks |
| POST   | `/api/tasks`         | Create task   |
| PUT    | `/api/tasks/:id`     | Update task   |
| DELETE | `/api/tasks/:id`     | Delete task   |

Task routes require authentication.

## Task Status

- Pending
- In Progress
- Completed

## Author

Developed as a Full Stack Development Internship Project.
