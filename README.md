# Gokul S — Developer Portfolio

A premium, responsive, dark-themed personal portfolio website for **Gokul S**, Computer Science Engineering student and aspiring Full Stack Developer.

Built with **React 18 + Vite, Tailwind CSS, Framer Motion, Lucide & React Icons**.

## Features

- Sticky navbar with active section highlighting and mobile hamburger menu
- Hero section with animated code window and availability badge
- About section with highlight cards
- Skills grouped into categories with tech icons (no fake percentages)
- Projects with technology badges and configurable GitHub / Live Demo buttons
- Education vertical timeline
- Certification cards with issuer colors and year labels
- Contact form with validation and transparent mailto fallback (no fake sending)
- Footer with quick links and social icons
- Dark / light theme toggle, smooth scrolling, scroll reveal animations
- Back-to-top button, SEO metadata, accessible controls
- All content centralized in `src/data/portfolio.js`

## Getting Started

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Production build

```bash
npm run build    # outputs to dist/
npm run preview  # locally preview the production build
```

## Customizing content

Everything you may want to change lives in **`src/data/portfolio.js`**:

- `personal` — name, role, email, phone, about text, social links
- `highlights` — About section highlight cards
- `skills` — skill categories and items
- `projects` — each project's title, year, description, tech stack and links
- `education` — timeline entries
- `certifications` — cards with title, issuer, year

Links that are left empty (`''`) automatically render as disabled buttons, so no fake URLs are ever shown.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Vite. Leave the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

Or via the CLI:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

## Project structure

```
portfolio/
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── portfolio.js      # ← all portfolio content
│   ├── hooks/
│   │   ├── useScrollSpy.js
│   │   └── useTheme.js
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Education.jsx
│       ├── Certifications.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── BackToTop.jsx
│       ├── Reveal.jsx
│       └── SectionHeader.jsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## License

For personal use by Gokul S.
