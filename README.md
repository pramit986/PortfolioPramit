# Pramit Kulkarni — Portfolio Website

A modern, cinematic 3D portfolio website with a full-screen video hero, glassmorphism UI, and a Node.js backend for the contact form.

---

## Project Structure

```
Portfolio website/
├── frontend/         ← Vite + React app
│   ├── src/
│   │   ├── components/   (Navbar, Hero, About, Skills, Projects, Contact, Footer)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
└── backend/          ← Express.js API server
    ├── routes/
    │   └── contact.js    (POST /api/contact)
    ├── server.js
    ├── .env
    └── package.json
```

---

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

### Backend
```bash
cd backend
# Copy .env.example → .env and fill in your Gmail credentials
npm install
npm run dev
# Runs at http://localhost:5000
```

---

## Environment Variables (backend/.env)

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `CLIENT_URL` | Frontend URL for CORS |
| `EMAIL_USER` | Your Gmail address |
| `EMAIL_PASS` | Gmail App Password |

> Generate an App Password at: https://myaccount.google.com/apppasswords

---

## Tech Stack

**Frontend**: Vite, React, Vanilla CSS, Lucide React  
**Backend**: Node.js, Express.js, Nodemailer, dotenv, CORS
