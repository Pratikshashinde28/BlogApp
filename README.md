# Blog Application – MERN Stack

## 1. Project Overview

The Blog Application is a web-based platform developed using the MERN stack. It is designed to allow users to create, read, update, and delete blog posts. It also includes user authentication and additional blog interaction features.

This project demonstrates full-stack development concepts, REST API design, database integration, authentication, frontend development, and the use of modern AI-assisted development tools.

## 2. Technology Stack

### Frontend
- React.js
- React Router
- JavaScript
- HTML5 and CSS3
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

### Development Tools
- Visual Studio Code
- Git and GitHub
- Code0 AI Coding Assistant
- OpenRouter

## 3. Project Structure

```text
BlogApp_Project/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── blogController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Blog.js
│   │   ├── Profile.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   │
│   ├── utils/
│   │   └── generateTokens.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   │
│   │   ├── components/
│   │   │   ├── AddComment.js
│   │   │   ├── BlogCard.js
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   │
│   │   ├── pages/
│   │   │   ├── AllBlogs.js
│   │   │   ├── Auth.js
│   │   │   ├── CreateBlog.js
│   │   │   ├── Dashboard.js
│   │   │   ├── EditBlog.js
│   │   │   ├── Login.js
│   │   │   ├── Profile.js
│   │   │   └── Register.js
│   │   │
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   │
│   └── package.json
│
├── documentation/
│   ├── code0-activity-1/
│   ├── code0-activity-2/
│   └── code0-activity-3/
│
├── .gitignore
└── README.md
```

## 4. Main Features

- User registration and login.
- User authentication using JWT.
- Create and publish blog posts.
- View available blog posts.
- Edit and delete blog posts.
- Like and dislike blog posts.
- User profile management.
- Protected frontend routes.
- REST API-based backend.
- MongoDB database integration.

*Feature availability and frontend-backend integration should be verified through application testing.*

## 5. Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB or MongoDB Atlas account
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Pratikshashinde28/BlogApp.git
cd BlogApp
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Do not upload your `.env` file or expose credentials in GitHub.

### Step 4: Start the Backend

```bash
npm start
```

The backend is configured to run on:

```text
http://localhost:5000
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 6: Start the Frontend

```bash
npm start
```

The React application should open at:

```text
http://localhost:3000
```

## 6. Backend API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/profile` | Create or update profile |
| POST | `/auth/logout` | Log out a user |

### Blog Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/blogs` | Retrieve blog posts |
| POST | `/blogs` | Create a blog post |
| PUT | `/blogs/:id` | Update a blog post |
| PATCH | `/blogs/:id` | Partially update a blog post |
| DELETE | `/blogs/:id` | Delete a blog post |
| POST | `/blogs/:id/like` | Like a blog post |
| POST | `/blogs/:id/dislike` | Dislike a blog post |

Protected routes require valid authentication where configured in the backend.

## 7. AI-Assisted Development Using Code0

Code0 was used as an AI coding assistant during the development and review of this project.

The purpose of using Code0 was to understand the existing codebase, identify integration issues, and assist with improving the application while maintaining control over code changes.

### Activity 1: Repository Analysis and Project Understanding

**Objective:** Understand the existing project structure and architecture.

**Activities performed:**
- Analyzed the complete project folder structure.
- Identified frontend and backend technologies.
- Examined React components and pages.
- Reviewed Express routes, controllers, middleware, and database models.
- Identified the API communication structure.
- Examined the overall MERN application architecture.

**Outcome:**

Developed an understanding of the existing application structure, its major components, and the responsibilities of the frontend and backend.

**Documentation:** `documentation/code0-activity-1/`

### Activity 2: Frontend and Backend Integration Audit

**Objective:** Investigate how the React frontend communicates with the Express backend.

**Activities performed:**
- Examined Axios API configuration.
- Reviewed authentication and registration flows.
- Checked frontend API endpoint paths against backend routes.
- Investigated localStorage usage.
- Reviewed JWT token handling.
- Examined protected routes and authentication middleware.
- Identified potential frontend-backend integration gaps.

**Outcome:**

The audit highlighted areas requiring further verification, including consistency in token storage, API usage across frontend pages, and matching frontend requests with backend endpoints.

**Documentation:** `documentation/code0-activity-2/`

### Activity 3: Code Improvement and Integration Fixes

**Objective:** Address the issues identified during the integration audit.

**Planned and assisted activities:**
- Review the proposed integration fixes.
- Improve consistency in API communication.
- Align frontend requests with backend endpoints.
- Review JWT token storage and Authorization headers.
- Improve error handling and validation.
- Preserve the existing React and Node.js application structure.
- Avoid unnecessary dependencies and unrelated code changes.
- Review proposed changes before accepting them.

**Outcome:**

This activity focuses on improving the reliability and consistency of frontend-backend communication. Implemented changes should be documented and verified before being marked as completed.

**Documentation:** `documentation/code0-activity-3/`

## 8. Security Considerations

- Passwords should be stored as secure hashes using bcrypt.
- Protected backend routes should validate JWT tokens.
- Sensitive credentials should be stored in environment variables.
- The `.env` file should not be committed to GitHub.
- Authentication tokens should be handled consistently.
- User input should be validated before processing.

## 9. Future Work

- Complete frontend-backend integration verification.
- Add and execute application tests.
- Improve validation and error handling.
- Verify authentication and authorization workflows.
- Perform a final application review.
- Document test results and screenshots.
- Prepare the final GitHub submission.

## 10. Repository

GitHub: https://github.com/Pratikshashinde28/BlogApp

---

**Project:** Blog Application  
**Architecture:** MERN Stack  
**Development Approach:** Full-Stack Development with AI-Assisted Code Review  
**AI Development Tool:** Code0
