# React + Firebase Auth App

A small single-page app built with **React (Vite)**, **react-router-dom** and **Firebase Authentication** (email/password). Styled with Tailwind CSS.

## Features

- Pages: Home, About, Contact, Sign Up, Sign In
- Sign up, sign in and logout with Firebase email/password auth
- Navbar changes with login state (Logout when signed in, Sign In / Sign Up when not)
- Home is protected: logged-out users are sent to Sign In
- Sign In and Sign Up send logged-in users to Home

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
  config/firebase.js          Firebase setup, exports auth
  components/layout/Navbar.jsx
  pages/                      Home, About, Contact, SignUp, SignIn
  App.jsx                     Routes
  main.jsx                    BrowserRouter + app entry
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Firebase project and a Web app at https://console.firebase.google.com.
3. In **Authentication > Sign-in method**, enable **Email/Password**.
4. Copy your web app config into [src/config/firebase.js](src/config/firebase.js), replacing the placeholder values.
5. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` start the dev server
- `npm run build` production build
- `npm run lint` run the linter
- `npm run preview` preview the production build

## Tech

React, Vite, react-router-dom, Firebase Auth, Tailwind CSS
