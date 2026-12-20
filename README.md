# Personal Finance Tracker

Stack: React + Tailwind, Node + Express, MongoDB + Mongoose, JWT auth.
Done: project setup, register, login, logout, protected dashboard.

## Run it
1. Install Node.js (current LTS).
2. In MongoDB Atlas: create a free cluster, add a database user, allow your IP, copy the connection string (add `/finance` before the `?`).
3. Terminal 1: `cd server`, `npm install`, copy `.env.example` to `.env`, fill it in, `npm run dev`
4. Terminal 2: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173

## How login works
1. The form sends your details to `/api/auth/register` or `/login`.
2. The server checks them. Passwords are stored only as bcrypt hashes.
3. It returns a JWT, a signed note saying which user you are.
4. The browser saves it and sends it with each request.
5. `requireAuth` verifies the signature before allowing access.

Trade-off: localStorage is simple but readable by injected scripts; httpOnly cookies are safer.
