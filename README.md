# Namra Shah — Portfolio

A modern personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Theme switching** — Dark/light mode with persistent storage
- **Smooth animations** — Framer Motion and Tailwind
- **Responsive layout** — Mobile-first design
- **Contact form** — EmailJS integration
- **Experiment space** — Thoughts, Music, Pictures, Insights (Info page via the “i” button)
- **Pictures carousel** — Supabase-backed gallery on the Info page

## Tech stack

- **React 19** + **Vite**
- **Tailwind CSS** — styling and dark mode
- **Framer Motion** — animations
- **EmailJS** — contact form
- **Supabase** — pictures data (optional)

## Getting started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
```

Output is in `dist/`. Preview with:

```bash
npm run preview
```

## Environment variables

Copy `.env.example` to `.env` and fill in your values.

If you’re migrating from the previous CRA setup, rename `REACT_APP_*` to `VITE_*`:

| Old (CRA)                | New (Vite)              |
|--------------------------|-------------------------|
| `REACT_APP_EMAILJS_*`     | `VITE_EMAILJS_*`         |
| `REACT_APP_SUPABASE_*`   | `VITE_SUPABASE_*`       |

- **EmailJS** — contact form: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`
- **Supabase** — pictures carousel on Info page: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── HeroSection.jsx
│   ├── AboutSection.jsx
│   ├── ExperienceSection.jsx
│   ├── ProjectsSection.jsx
│   ├── ContactSection.jsx
│   ├── InfoPage.jsx
│   ├── ExperimentHeroSection.jsx
│   ├── BackgroundWords.jsx
│   ├── MusicSection.jsx
│   ├── PicturesSection.jsx
│   ├── PicturesCarousel.jsx
│   └── InsightsSection.jsx
├── lib/
│   └── supabase.js
├── App.jsx
├── main.jsx
└── index.css
```

## Assets (in `public/`)

- `profile-dark.JPG` — profile photo (dark theme)
- `profile-light.JPG` — profile photo (light theme)
- `favicon.png` — favicon
- `background-words.txt` — words for the Thoughts section on the Info page

## Deployment

Build and deploy the `dist/` folder to Vercel, Netlify, or any static host.
