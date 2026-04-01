# Mohammad Haneef — Portfolio

A personal developer portfolio built with **React + Vite**.

## 🗂 Folder Structure

```
portfolio/
├── public/
│   └── haneef_resume.pdf        ← Your resume (PDF)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── About.jsx / .css
│   │   ├── Skills.jsx / .css
│   │   ├── Projects.jsx / .css
│   │   ├── Education.jsx / .css
│   │   ├── Resume.jsx / .css
│   │   ├── Contact.jsx / .css
│   │   └── Footer.jsx / .css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## 🌐 Deploy to GitHub Pages (Step by Step)

### Step 1 — Create GitHub repo

1. Go to https://github.com/new
2. Name it `portfolio` (or `haneefmd884.github.io` for root URL)
3. Keep it **Public**, click **Create repository**

### Step 2 — Install gh-pages package

```bash
npm install --save-dev gh-pages
```

### Step 3 — Update vite.config.js

If your repo name is `portfolio`, add the base path:

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',   // ← change 'portfolio' to your repo name
})
```

> If your repo is named `haneefmd884.github.io`, keep `base: '/'` (no change needed).

### Step 4 — Add deploy script to package.json

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Step 5 — Push code to GitHub

```bash
git init
git add .
git commit -m "initial portfolio"
git branch -M main
git remote add origin https://github.com/haneefmd884/portfolio.git
git push -u origin main
```

### Step 6 — Deploy

```bash
npm run deploy
```

This builds the project and pushes the `dist/` folder to the `gh-pages` branch automatically.

### Step 7 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under **Branch**, select `gh-pages` → `/ (root)`
3. Click **Save**

Your portfolio will be live at:
👉 `https://haneefmd884.github.io/portfolio/`

---

## ✏️ How to Update Content

- **Personal info / links** → `src/components/About.jsx`
- **Projects** → `src/components/Projects.jsx` (edit the `projects` array)
- **Skills** → `src/components/Skills.jsx` (edit the `skillGroups` array)
- **Resume PDF** → Replace `public/haneef_resume.pdf` with your new file (keep same filename)

After changes, just run `npm run deploy` again.
