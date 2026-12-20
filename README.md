# StudyDesk

A small study planner built with **React (Vite)**, **react-router-dom**, **Firebase Authentication** (email/password) and **Firestore**. Styled with Tailwind CSS.

Sign up, then add tasks with a subject and due date, tick them off and track your progress. Every user only sees their own tasks.

## Features

- Pages: Home, About, Contact, Sign Up, Sign In
- Sign up, sign in and logout with Firebase email/password auth
- Navbar changes with login state (Logout when signed in, Sign In / Sign Up when not)
- Home (the planner) is protected: logged-out users are sent to Sign In
- Sign In and Sign Up send logged-in users to Home
- Planner: add, tick and delete tasks, filter by All / To do / Done, progress bar, overdue and due-today labels
- Tasks are saved in Firestore with the owner's `uid`, and security rules make sure users can only read and change their own

## Routes

| Path       | Page    | Notes                         |
| ---------- | ------- | ----------------------------- |
| `/`        | Home    | Login required                |
| `/about`   | About   | Public                        |
| `/contact` | Contact | Public                        |
| `/signup`  | Sign Up | Redirects to `/` if logged in |
| `/login`   | Sign In | Redirects to `/` if logged in |

## Project structure

```
src/
  config/firebase.js            Firebase setup, exports auth and db
  components/layout/Navbar.jsx
  components/TaskItem.jsx       One task row
  pages/                        Home, About, Contact, SignUp, SignIn
  App.jsx                       Routes
  main.jsx                      BrowserRouter + app entry
firestore.rules                 Security rules for the database
```

## Data model

Collection `tasks`, one document per task:

| Field       | Type    | Example          |
| ----------- | ------- | ---------------- |
| `uid`       | string  | owner's user id  |
| `title`     | string  | `Read chapter 4` |
| `subject`   | string  | `Programming`    |
| `dueDate`   | string  | `2026-12-22`     |
| `done`      | boolean | `false`          |
| `createdAt` | number  | `1766000000000`  |

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Firebase project and a Web app at https://console.firebase.google.com.
3. In **Authentication > Sign-in method**, enable **Email/Password**.
4. In **Firestore Database**, click **Create database** (start in production mode).
5. In **Firestore Database > Rules**, paste the contents of [firestore.rules](firestore.rules) and click **Publish**.
6. Copy your web app config into [src/config/firebase.js](src/config/firebase.js), replacing the placeholder values.
7. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` start the dev server
- `npm run build` production build
- `npm run lint` run the linter
- `npm run preview` preview the production build

## Tech

React, Vite, react-router-dom, Firebase Auth, Firestore, Tailwind CSS
