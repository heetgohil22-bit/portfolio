# Heet Gohil — Portfolio

A dark editorial developer portfolio for **Heet Gohil** (Creative Developer & B.Tech Computer Engineering student), built with React, Vite, Tailwind CSS, GSAP, and Lenis.

**Live Site:** [heetgohil22-bit.github.io/portfolio](https://heetgohil22-bit.github.io/portfolio/)

---

## Features

- **Interactive Hero Centerpiece:** 3D mouse-tilt monogram frame with animated intro choreography and live availability status.
- **Featured Work Bento Grid:** Interactive browser-window previews for 5 projects with direct live links:
  - **Project Polis Dashboard** — Analytics dashboard (`React`, `Three.js`, `D3`, `WebSockets`)
  - **Scientific Calculator** — Precision calculator web app (`HTML`, `CSS`, `JavaScript`)
  - **Manoj Tailors** — Responsive business website (`HTML`, `CSS`, `JavaScript`)
  - **Emergency Help Portal** — Quick-access emergency services portal (`HTML`, `CSS`, `JavaScript`)
  - **GradeGlider** — EdTech student performance platform (`Student Management`, `Grade Analytics`, `Cloud Database`)
- **About, Journey, Skills & Services:** Scroll-triggered stat counters (`300+` DSA problems, `5` projects, `2` internships, `15+` technical skills), learning milestones, grouped tech stack, and custom SVG service cards.
- **Interactive Contact Section:** One-click email copy, direct `mailto:` action, and a Quick Note message form (supports Formspree or pre-filled email fallback).
- **Smooth Motion & Accessibility:** GSAP + ScrollTrigger reveals, Lenis smooth scrolling, keyboard navigation, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework:** React 19, Vite 7
- **Styling:** Tailwind CSS v4 + custom CSS tokens (`#0b0c0b` background, `#f0efe9` foreground, `#c7fb55` accent)
- **Typography:** Geist, Instrument Serif, JetBrains Mono
- **Animation:** GSAP (ScrollTrigger) & Lenis

---

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/heetgohil22-bit/portfolio.git
   cd portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local Vite URL printed in your terminal (usually `http://localhost:5173`).

> Note: Do not open `index.html` directly via VS Code **Go Live**—Vite is required to compile the React JSX source.

### Build & Preview

```bash
npm run build
npm run preview
```

---

## Customization

All profile details, projects, milestones, skills, services, and contact settings are centralized in:

- `src/data/portfolioData.js`

To enable direct Formspree submissions on the contact form, replace `YOUR_FORM_ID` in `contact.formspreeEndpoint` inside `src/data/portfolioData.js` with your Formspree form ID.

---

## Deployment (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` automatically builds and deploys `dist/` whenever changes are pushed to `main`.

In your repository settings, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml
├── public/images/
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Hero.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ServicesSection.jsx
│   │   └── SiteNav.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Connect

- **Email:** [heetgohil22@gmail.com](mailto:heetgohil22@gmail.com)
- **GitHub:** [github.com/heetgohil22-bit](https://github.com/heetgohil22-bit)
- **LinkedIn:** [linkedin.com/in/heet-gohil-0b9a85384](https://www.linkedin.com/in/heet-gohil-0b9a85384/)
