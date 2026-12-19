# Blogs Application

A full-stack blog application project based on the **Blogs Application Development** assignment. The goal is to let users create an account, log in, browse blog posts, and manage their own writing.

> **Project status:** This README documents the assignment requirements and a suggested development setup. Features listed below are requirements, not a verified statement that every feature has been implemented.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, HTML, CSS, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |

## Required Features

### Authentication and User Interface
- User registration and login
- Login screen
- Register screen
- All Blogs screen
- Create Blog screen
- Edit Blog screen

### Blog Management
- Create blog posts
- Like or dislike blog posts
- Edit or delete your own blog posts

### Authorization and Session Management
- Enforce ownership checks in the **backend**, not only in the UI
- Display basic user information in a profile section
- Allow users to log out and end their session securely

## Suggested Project Structure

The following is an **example only**. Adjust it to match the real repository:

```text
blogs-application/
├── frontend/           # React application
├── backend/            # Express API
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local or hosted)
- Git (optional)

### 1. Get the project

```bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_REPOSITORY_FOLDER>
```

Alternatively, open the existing project folder in VS Code.

### 2. Install dependencies

If your repository has separate `frontend` and `backend` folders containing `package.json` files:

```bash
cd backend
npm install
```

In a second terminal, from the project root:

```bash
cd frontend
npm install
```

### 3. Configure environment variables

If your backend requires environment variables, create its local `.env` file according to the code/configuration in the repository. Common **examples** are:

```dotenv
PORT=5000
MONGODB_URI=<YOUR_MONGODB_CONNECTION_STRING>
JWT_SECRET=<YOUR_RANDOM_SECRET>
```

These names are **examples, not verified requirements** of this repository. Check the backend source for the actual names. Never commit a real `.env` file, database credentials, or secrets.

### 4. Start the application

Inspect each `package.json` file's `scripts` section to find the actual commands. For example, if `dev` scripts are defined:

**Backend terminal** (inside `backend`):

```bash
npm run dev
```

**Frontend terminal** (inside `frontend`):

```bash
npm run dev
```

If your project uses different scripts or folder names, use those instead. The browser URL and API port depend on your local configuration.

## Application Workflow

1. A user registers or logs in.
2. The user browses posts on the All Blogs page.
3. The user creates a post and can interact with posts through likes or dislikes.
4. The user can edit or delete only posts they own.
5. The user can view their profile and log out.

## Security Expectations

- Validate inputs on the backend.
- Authenticate requests before allowing protected actions.
- Check post ownership in the backend before edit/delete operations.
- Store passwords securely as hashes, never as plain text.
- Keep database URLs, session keys, and other credentials out of Git.

## Testing Checklist

- [ ] Registration works
- [ ] Login works
- [ ] All Blogs page displays posts
- [ ] Create Blog works
- [ ] Edit Blog works for the post owner
- [ ] Delete works for the post owner
- [ ] Edit/delete are blocked for other users by the backend
- [ ] Like and dislike work
- [ ] Profile displays basic account details
- [ ] Logout ends the session

## Notes

The assignment specifies the technology choices and functional requirements but does **not** provide the exact directory structure, API endpoints, environment variable names, or installation scripts. Update this README after checking your actual project code.

## Assignment Source

Prepared using the provided **Blogs Application Development** assignment PDF.
