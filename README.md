# Smart Study Planner (MERN Stack)

A full-stack web app where students can plan study sessions, set an in-app reminder time for each session, and track their daily progress. Each student sees only their own sessions.

- **Live app:** _add your deployed link here_
- **GitHub:https://github.com/ksinduja0504-alt/smart-study-planner
- **Test login:** `test@example.com` / `test123` _(register this user once on your deployed app, then keep this line)_

## Features

- Register, login and logout (JWT authentication, bcrypt password hashing)
- Add, view, edit and delete study sessions
- Mark a session as Completed or back to Pending
- Dashboard showing today's sessions (protected: only after login)
- Reminder labels: **Due Now** (reminder time reached, within 30 minutes) and **Overdue** (pending and the reminder time passed by more than 30 minutes, or from an earlier day)
- Daily progress summary: completed vs total sessions, minutes completed, progress bar
- Form validation on every form (client side and server side)
- Each user can access only their own sessions

Reminders are shown inside the app only (no email, SMS or push).

## Technologies

React (Vite), React Router, Fetch API, Node.js, Express, MongoDB Atlas, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `dotenv`, `cors`.

## Project structure

```
client/   React frontend
server/   Express + MongoDB backend
```

## Setup (run locally)

1. Clone the repo.
2. Backend:
   ```
   cd server
   npm install
   cp .env.example .env     # then fill in your own values
   npm run dev
   ```
3. Frontend (new terminal):
   ```
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```
4. Open http://localhost:5173

## Environment variables (names only)

**server/.env**

| Name | Purpose |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `CLIENT_URL` | Frontend URL allowed by CORS |

**client/.env**

| Name | Purpose |
|---|---|
| `VITE_API_URL` | Backend API base URL, e.g. `http://localhost:5000/api` |

`.env` and `node_modules` are not uploaded (see `.gitignore`).

## API endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register (name, email, password) |
| POST | `/api/auth/login` | No | Login, returns token and user |
| GET | `/api/auth/me` | Yes | Check the current token |
| GET | `/api/sessions` | Yes | List my sessions (optional `?date=YYYY-MM-DD`) |
| GET | `/api/sessions/:id` | Yes | Get one of my sessions |
| POST | `/api/sessions` | Yes | Create a session |
| PUT | `/api/sessions/:id` | Yes | Edit a session or change its status |
| DELETE | `/api/sessions/:id` | Yes | Delete a session |

Protected endpoints need the header `Authorization: Bearer <token>`.

Session body example:

```json
{
  "subject": "Mathematics",
  "topic": "Percentages",
  "studyDate": "2026-12-21",
  "duration": 45,
  "reminderTime": "18:30",
  "status": "Pending"
}
```

## Deployment

- Database: MongoDB Atlas (allow your host's IP in Network Access)
- Backend: Render (root directory `server`, build `npm install`, start `npm start`, add the 4 env variables)
- Frontend: Netlify or Vercel (root directory `client`, build `npm run build`, publish `dist`, set `VITE_API_URL` to the deployed backend URL + `/api`)
- After deploying the frontend, set the backend `CLIENT_URL` to the frontend URL.

## Screenshots

Add 4-6 screenshots here: Login, Dashboard, Add Session, Progress summary.

## AI tools used and how the output was checked

AI (Claude) was used for code generation, debugging help and writing this README. Edit the table below to match what you actually asked and changed.

| # | Task | Sample prompt | What was checked or corrected |
|---|---|---|---|
| 1 | Code generation | "Build a MERN Smart Study Planner with JWT auth, Mongoose schemas for User and StudySession, and CRUD APIs where each user sees only their own sessions." | Tested every endpoint in Postman; confirmed another user's session id returns 404. |
| 2 | Logic | "Write a function that labels a pending session as Due Now when the reminder time has arrived, and Overdue when it is past." | Tested with different times; fixed the rule to use a 30-minute Due Now window. |
| 3 | README | "Write a README with features, setup steps, env variable names and API endpoints." | Removed real values, added my live link and test login. |

All AI-generated code was read, run and tested before submission; secrets are kept in `.env` files and not committed.
