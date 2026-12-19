# Blogs Application

A full-stack MERN Blog Application that allows users to register, log in, browse blog posts, create and manage their own posts, interact with other posts, and manage their profile.

## Project Overview

The Blogs Application is developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides a platform for users to manage blog content through a web-based interface and a backend REST API.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, React Router, HTML, CSS |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Axios |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcrypt |
| Version Control | Git and GitHub |

## Project Structure

```text
BlogApp_Project/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── blogController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Blog.js
│   │   ├── Profile.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   ├── utils/
│   │   └── generateTokens.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── AddComment.js
│   │   │   ├── BlogCard.js
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/
│   │   │   ├── AllBlogs.js
│   │   │   ├── Auth.js
│   │   │   ├── CreateBlog.js
│   │   │   ├── Dashboard.js
│   │   │   ├── EditBlog.js
│   │   │   ├── Login.js
│   │   │   ├── Profile.js
│   │   │   └── Register.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
│
├── documentation/
│   └── code0-activity-1/
│
├── .gitignore
└── README.md
```

## Features

### 1. Authentication and User Interface

- User registration and login.
- Login and registration screens.
- All Blogs screen.
- Create Blog screen.
- Edit Blog screen.
- Protected routes for authenticated users.

### 2. Blog Management

- Create blog posts.
- View available blog posts.
- Edit existing blog posts.
- Delete blog posts.
- Like and dislike blog posts.

### 3. Authorization and Profile Management

- JWT-based authentication.
- Password hashing using bcrypt.
- Backend authentication middleware.
- Backend ownership checks for blog modifications.
- User profile management.
- Logout functionality.

**Note:** The frontend and backend integration is still being reviewed. The listed functionality describes the application's implemented structure and intended behavior; each feature should be tested before being considered fully verified.

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/Pratikshashinde28/BlogApp.git
cd BlogApp
```

Alternatively, open the existing project folder in VS Code.

### 2. Install Backend Dependencies

Open a terminal in the project root:

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the environment variables required by your backend configuration.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**Important:**
- Check the backend source code for the exact environment variable names.
- Add any required JWT secrets according to the backend implementation.
- Never upload `.env` files or secret credentials to GitHub.
- Replace example values with your own configuration.

### 5. Start the Backend Server

Open a terminal:

```bash
cd backend
npm start
```

The backend uses the start script defined in `backend/package.json`.

### 6. Start the Frontend Application

Open another terminal:

```bash
cd frontend
npm start
```

The React development server will start. The browser normally opens at:

```text
http://localhost:3000
```

The backend API is configured to use:

```text
http://localhost:5000/api
```

These URLs depend on your local configuration.

## Application Workflow

1. A new user registers an account.
2. The user logs in to the application.
3. The user browses available blog posts.
4. Authenticated users can create blog posts.
5. Users can interact with posts through likes and dislikes.
6. Users can edit or delete their own blog posts, subject to backend authorization.
7. Users can access their profile and log out.

## Backend API Structure

The backend exposes REST API routes under `/api`.

### Authentication Routes

Base URL: `/api/auth`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| POST | `/profile` | Create or update profile-related data, depending on controller implementation |
| POST | `/logout` | Log out a user |

### Blog Routes

Base URL: `/api/blogs`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Retrieve blog posts |
| POST | `/` | Create a blog post |
| PUT | `/:id` | Update a blog post |
| PATCH | `/:id` | Partially update a blog post |
| DELETE | `/:id` | Delete a blog post |
| POST | `/:id/like` | Like a blog post |
| POST | `/:id/dislike` | Dislike a blog post |

Protected routes require authentication according to the backend route configuration.

## Security Considerations

- Passwords should be stored as secure hashes rather than plain text.
- Protected API endpoints should validate authentication tokens.
- Blog ownership should be checked on the backend before allowing edit or delete operations.
- Database credentials and JWT secrets should remain in environment variables.
- Sensitive configuration files must not be committed to GitHub.

## Testing Checklist

The following checklist can be used to verify the application:

- [ ] Backend connects successfully to MongoDB.
- [ ] Frontend starts successfully.
- [ ] User registration works.
- [ ] User login works.
- [ ] All Blogs page displays blog posts.
- [ ] Create Blog functionality works.
- [ ] Edit Blog functionality works.
- [ ] Delete Blog functionality works.
- [ ] Users cannot modify posts belonging to other users.
- [ ] Like and dislike functionality works.
- [ ] Profile information is displayed correctly.
- [ ] Logout works correctly.
- [ ] Invalid inputs are handled appropriately.
- [ ] API errors are handled appropriately.

## AI-Assisted Development Documentation

This project uses Code0, a VS Code AI coding assistant, to support repository analysis, code understanding, debugging, and development activities.

AI-generated suggestions are treated as assistance rather than automatically accepted solutions. Relevant code and outputs are independently reviewed and tested before changes are considered complete.

### Activity 1: Repository Architecture and Codebase Analysis

**Objective:**

Understand the existing MERN Blog Application, its project structure, major components, backend architecture, and frontend-backend communication before making code changes.

**Tool Used:**

- Visual Studio Code
- Code0 Extension
- OpenRouter AI Provider
- Code-Zero Agent

**Task Performed:**

I used Code0 to analyze the existing Blog Application repository. I asked it to inspect the project structure and explain how the frontend and backend are organized and how the application works.

**Key Findings:**

1. **Frontend:** The application uses React and React Router to manage pages and navigation.
2. **Backend:** The application uses Node.js and Express.js to provide REST API endpoints.
3. **Database:** MongoDB is connected through Mongoose models.
4. **Authentication:** The backend contains registration, login, password hashing, JWT authentication, and authentication middleware.
5. **Blog functionality:** The backend contains operations for creating, retrieving, updating, deleting, liking, and disliking blog posts.
6. **Frontend-backend integration:** The analysis identified potential inconsistencies between API-based communication and browser localStorage usage, including different token storage keys.

**Independent Verification:**

The Code0 analysis provides an initial understanding of the codebase. The identified API calls, localStorage usage, authentication flow, and backend endpoints are being checked against the actual source files before making changes.

**Outcome:**

This activity helped me understand the existing application architecture, identify areas requiring further investigation, and plan the next development steps without making unnecessary changes to the codebase.

**Screenshots:**

The screenshots documenting this activity are stored in:

```text
documentation/code0-activity-1/
```

The screenshots include:

1. Code0 model selection.
2. Repository analysis prompt.
3. Folder structure explanation.
4. Frontend-backend integration findings.

### Future Code0 Activities

Further Code0 activities will document:

- Investigation and verification of frontend-backend integration.
- Identification and resolution of application issues.
- Validation and error-handling improvements.
- Testing and verification of application functionality.

## Assignment Information

This project is being prepared as part of the Software Developer Intern practical assignment for Frigga Cloud Labs.

The project demonstrates the use of the MERN stack, application architecture