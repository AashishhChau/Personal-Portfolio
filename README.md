# Aashish Chaudhary — MERN Stack Developer Portfolio

A premium, animated, fully responsive personal portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build to dist/
```

## Customize

- **Content**: edit the files in `src/data/` — `skills.js`, `projects.js`, `experience.js`, `services.js`, `nav.js`.
- **Colors / fonts**: design tokens live in `src/index.css` under `@theme` (dark) and `[data-theme='light']` (light mode overrides).
- **Resume**: replace `public/resume.pdf.txt` with a real `public/resume.pdf` — the Hero "Download Resume" button already links to `/resume.pdf`.
- **Contact form (EmailJS)**: open `src/components/Contact/Contact.jsx` and set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, and `EMAILJS_PUBLIC_KEY` from your EmailJS account. Until you do, the form simulates a successful send so you can review the UI.
- **Socials**: update the GitHub/LinkedIn/email links in `Hero.jsx`, `Contact.jsx`, and `Footer.jsx`.
- **Avatar**: `TechOrbit.jsx` currently renders initials in a glass circle — swap in a real photo by replacing that div with an `<img>`.

## Structure

```
src/
├── components/
│   ├── Navbar, Hero, About, Skills, Projects,
│   │   Experience, Services, Achievements, Contact, Footer
│   └── UI/            shared primitives (buttons, cards, background, loader…)
├── data/               content as plain JS objects/arrays
├── hooks/              scroll progress, active section, count-up, media query
├── App.jsx
└── main.jsx
```

## Notes

- Dark mode is default; the sun/moon icon in the navbar toggles light mode.
- Respects `prefers-reduced-motion` (cursor glow and most animations disable automatically).
- Three.js/React Three Fiber was left out to keep the bundle lean — the animated gradient + grid background delivers a similar depth without the extra dependency. Happy to add it if you want a literal 3D scene.
