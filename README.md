# My Portfolio

A modern, interactive personal portfolio website built with React 19, Vite, and Tailwind CSS 4. This one-page site showcases skills, projects, education, and contact details with custom canvas-based animations, scroll-triggered reveals, and a polished dark theme.

## ✨ Highlighted Features

- **Animated water loader** — an entrance screen that types out "FULL STACK DEVELOPER" on load before revealing the site (`src/components/WaterLoader.jsx`).
- **ASCII image reveal** — a canvas-powered effect on the hero profile image: hover reveals the real photo through an ASCII glyph lens that tracks your cursor (`AsciiReveal` in `Hero.jsx`).
- **3D tilt card** — the developer portrait tilts in 3D space as you move the mouse over it.
- **Scroll-reveal animations** — sections fade and slide into view via an `IntersectionObserver`-based `useReveal` hook as you scroll.
- **Cube & orbit decorations** — decorative 3D cubes (`Cube3D`) and animated orbit rings (`OrbitRing`) dotted around the hero section.
- **Projects showcase** — a featured project card plus additional projects, each with live demo and source links.
- **Copy-to-clipboard email** — one-click email copy in the contact section.
- **Resume download** — direct link to a hosted resume.
- **Fully responsive** — works on mobile, tablet, and desktop with a collapsible navigation menu and active-section scroll spy.
- **Smooth scrolling** — native smooth scroll between sections.

## 🧰 Sections

- **Hero** — personal introduction, skill chips, social links, and the interactive ASCII portrait.
- **About** — developer profile card, core technologies, and interests ("Things I enjoy").
- **Skills** — grouped into Frontend Development, Backend Development, Programming Languages, and Tools & Platforms.
- **Projects** — Portfolio Website, ResumeCraft, and VibeCode UI with descriptions, tech stacks, and links.
- **Education** — a vertical timeline from secondary school through the in-progress BCA degree.
- **Contact** — email with copy-to-clipboard, social links, and a "start a conversation" mailto button.
- **Footer** — branding, social icons, and back-to-top link.

## 🛠️ Technologies

- **React 19** — UI library
- **Vite 7** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling (via `@tailwindcss/vite`)
- **Canvas 2D API** — custom ASCII image rendering in the hero
- **Framer Motion** and **GSAP** — animation dependencies
- **React Icons** (fa6, fa, si) and **Lucide React** — iconography
- **Intersection Observer** — scroll reveal behavior

## 📁 Project Structure

```
My-Portfolio/
├─ public/
│  ├─ Profile.png
│  ├─ favicon.jpg
│  └─ projects/
│     ├─ Portfolio.png
│     ├─ ResumeCraft.png
│     └─ VibecodeUi.png
├─ src/
│  ├─ components/
│  │  ├─ About.jsx
│  │  ├─ Contact.jsx
│  │  ├─ Education.jsx
│  │  ├─ Footer.jsx
│  │  ├─ Hero.jsx
│  │  ├─ Navbar.jsx
│  │  ├─ Projects.jsx
│  │  ├─ Skills.jsx
│  │  └─ WaterLoader.jsx
│  ├─ hooks/
│  │  └─ useReveal.js
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ README.md
├─ package.json
├─ tailwind.config.js
├─ vite.config.js
└─ eslint.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm or yarn

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

Open the local URL shown in the terminal to view the portfolio.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

## 🛠️ Available Scripts

- `npm run dev` — Start the Vite development server.
- `npm run build` — Create a production build.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run ESLint across the project.
- `npm run deploy` — Build and deploy to GitHub Pages.

## 📦 Featured Projects

| Project | Description | Tech |
|---------|-------------|------|
| **Portfolio Website** | This personal portfolio with smooth animations, interactive sections, and a polished UX. | React, Tailwind CSS, Framer Motion, GSAP, Vite |
| **ResumeCraft** | Client-side resume builder with live A4 previews, inline editing, undo/redo, and PDF/HTML export. | React 19, Vite 8, Tailwind CSS v4, jsPDF, LocalStorage |
| **VibeCode UI** | Frontend design toolkit for themes, palettes, gradients, typography scales, and reusable UI components. | React, Vite, Tailwind CSS, LocalStorage |

Each project links to its source code and a live preview.

## 🧩 Customization

To update the portfolio content:

1. `src/components/Hero.jsx` — main greeting, introduction, skill chips, social links, resume link.
2. `src/components/About.jsx` — personal story, background, core technologies, interests.
3. `src/components/Skills.jsx` — grouped skills (frontend, backend, languages, tools).
4. `src/components/Projects.jsx` — featured and additional projects.
5. `src/components/Education.jsx` — academic timeline entries.
6. `src/components/Contact.jsx` — contact email and social links.
7. `src/components/WaterLoader.jsx` — the entrance loader text and timing.

Styling lives in `tailwind.config.js`, `src/index.css`, and `src/App.css`. Scroll reveal behavior is in `src/hooks/useReveal.js`.

## 📄 License

Use or adapt this portfolio structure freely for your own personal website.