# 🚀 Nexora IT — Full Stack Website

> **Build. Innovate. Scale.** — A premium IT company website with React + Vite frontend and Node.js + Express backend.

---

## ✨ Features

- ⚡ **Vite + React 18** — blazing fast HMR
- 🎨 **Tailwind CSS** — utility-first styling
- 🎬 **Framer Motion** — scroll reveal, staggered animations, micro-interactions
- 🌓 **Dark / Light mode** — persisted toggle
- 🖱️ **Custom cursor** — dual-layer cursor with follower
- 📱 **Fully responsive** — mobile, tablet, desktop
- 📧 **Contact form** — Node.js backend with Nodemailer + auto-reply
- 💬 **WhatsApp integration** — direct chat link
- ⚙️ **Rate limiting** — protect the contact endpoint
- 🔤 **Custom fonts** — Syne (display) + DM Sans (body) + JetBrains Mono

---

## 📁 Project Structure

```
nexora-it/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navbar with mobile menu
│   │   ├── Hero.jsx            # Hero with typing animation + particles
│   │   ├── Services.jsx        # Service cards with hover effects
│   │   ├── Portfolio.jsx       # Filterable project grid
│   │   ├── WhyUs.jsx           # Feature cards + CTA banner
│   │   ├── Testimonials.jsx    # Auto-carousel reviews
│   │   ├── About.jsx           # Company story + timeline + tech stack
│   │   ├── Contact.jsx         # Form + WhatsApp + contact info
│   │   ├── Footer.jsx          # Links + socials + back-to-top
│   │   ├── CustomCursor.jsx    # Dual cursor with lerp animation
│   │   └── PageLoader.jsx      # Animated splash screen
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Global styles + Tailwind directives
├── backend/
│   ├── server.js               # Express API + Nodemailer
│   ├── package.json
│   └── .env.example            # Environment variable template
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

---

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- **npm** v9+

---

### 1️⃣ Install Frontend Dependencies

```bash
# From project root
npm install
```

### 2️⃣ Run the Frontend

```bash
npm run dev
# Opens at http://localhost:5173
```

---

### 3️⃣ Setup Backend (Optional — for contact form emails)

```bash
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-char-app-password   # Gmail App Password
NOTIFY_EMAIL=your-gmail@gmail.com
```

> **📌 Gmail App Password Setup:**
> Go to [Google Account → Security → App Passwords](https://myaccount.google.com/apppasswords)
> Generate a password for "Mail" and paste it as `EMAIL_PASS`.

### 4️⃣ Run the Backend

```bash
# In backend/ directory
npm run dev
# Runs at http://localhost:5000
```

---

## 🌐 Production Build

```bash
# Build frontend
npm run build          # outputs to dist/

# Preview production build
npm run preview
```

For backend, deploy to **Railway**, **Render**, **Fly.io**, or **VPS**.

---

## 🎨 Customization Guide

### Update company details
Search for `nexorait` / `Nexora IT` / `99999 99999` across components and replace with your real info.

### Change accent color
In `tailwind.config.js`, update the `brand` color palette. The default is **electric teal** (`#00C9A7`).

### Add real projects
Edit the `PROJECTS` array in `src/components/Portfolio.jsx`.

### Add real testimonials
Edit the `REVIEWS` array in `src/components/Testimonials.jsx`.

### WhatsApp number
Replace `919999999999` with your real number (country code + number, no `+` or spaces).

---

## 🤝 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite 5, Tailwind CSS 3  |
| Animation | Framer Motion 11                  |
| Icons     | React Icons 5                     |
| Routing   | React Scroll                      |
| Toasts    | React Hot Toast                   |
| HTTP      | Axios                             |
| Backend   | Node.js, Express 4                |
| Email     | Nodemailer (Gmail SMTP)           |
| Security  | express-rate-limit                |

---

## 📄 License

MIT — free to use and modify.

---

Built with ❤️ for **Nexora IT** · Pune, Maharashtra, India
