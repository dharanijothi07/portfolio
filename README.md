# Dharani J — Portfolio Website

A modern, full-stack portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Node.js**, **Express**, and **SQLite**.

## Features
- **Sections:** Home, About & Education, Skills, Projects (with interactive detail modals), Internships & Achievements, Certifications, Resume Download/Print, and Contact.
- **Backend API & Database:** Express server with SQLite (`node:sqlite`) to store contact form submissions.
- **Security & Configuration:** Environment variables via `.env`, `helmet`, and `cors`.

## Project Structure
```
dharani-portfolio/
├── client/
│   ├── public/
│   │   ├── profile.jpg
│   │   └── resume.html
│   ├── src/
│   │   ├── data/
│   │   │   └── portfolioData.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── db.js
│   ├── index.js
│   └── package.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites
- **Node.js v22.5+ or v24+** (uses built-in `node:sqlite`)
- **npm**

## Local Setup & Installation

1. **Clone or copy the project folder** to your machine:
   ```bash
   cd dharani-portfolio
   ```

2. **Create `.env` from `.env.example`:**
   ```bash
   cp .env.example .env
   ```
   Update the values in `.env` if needed.

3. **Install dependencies:**
   ```bash
   npm install --prefix server
   npm install --prefix client
   ```

4. **Build the frontend:**
   ```bash
   npm run build --prefix client
   ```

5. **Start the server:**
   ```bash
   npm start --prefix server
   ```
   Open **http://localhost:5000** in your browser.

## API Endpoints
- `GET /api/health` — Server health check
- `POST /api/contact` — Submit a contact message (`name`, `email`, `subject`, `message`)
- `GET /api/contact` — Retrieve stored contact messages

## Deployment
- **Render / Railway / Fly.io / VPS:**
  1. Set environment variables (`PORT`, `NODE_ENV=production`, `DB_PATH`, `CORS_ORIGIN`, `CONTACT_EMAIL`).
  2. Build command: `npm install --prefix server && npm install --prefix client && npm run build --prefix client`
  3. Start command: `npm start --prefix server`
