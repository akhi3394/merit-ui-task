# Creators.app

Creators.app is a responsive website prototype for creators to build a profile, share content, and manage fan calls. This project was created for the Purple Merit Technologies Full Stack Developer assignment.

The app demonstrates account sign-in and onboarding, a customizable creator website, and booking and availability management. It is a front-end demo with no backend. Demo data and progress are stored in the browser.

## Features

- Sign in or create an account with email, or try phone sign-in with a demo OTP.
- Complete a creator profile and upload or crop a profile photo.
- Preview a creator website and customize its colors and fonts.
- Review call requests, manage weekly availability, and mark unavailable dates.
- Use the Demo button to explore sample account details and call notification states.
- View the interface on desktop and small screens.

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router 7
- Redux Toolkit
- Phosphor Icons

## Run locally

Install Node.js LTS. From the project folder, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

## Demo sign-in

- Existing account: `aanya@example.com` with password `Creator@123`
- Phone sign-in: enter any 10-digit number and use OTP `123456`
- New account: use a different email and a password with at least 8 characters, including a letter, number, and symbol

## Build and deploy

Run `npm run build` to type-check the project and create a production build in `dist/`. Run `npm run preview` to view the build locally.

To deploy with Vercel, use `npm run build` as the build command and `dist` as the output directory. The included `vercel.json` supports direct navigation to app routes.
