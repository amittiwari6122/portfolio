# Amit Tiwari — Portfolio

Personal portfolio for a Java & full-stack developer.
React + Vite + GSAP (ScrollTrigger) + Lenis + Three.js, plain JavaScript.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build
```

## Edit your content (no JSX changes needed)

| What | File |
| --- | --- |
| Email, GitHub, LinkedIn, phone, resume path, profile photo path, education years | `src/data/site.js` |
| Projects: text, tech, GitHub / live links, screenshot path, `status`, `featured`, case-study fields | `src/data/projects.js` |
| Internships: dates (`YOUR_DATES`), tech, key work (`highlights`) | `src/data/experience.js` |
| Skills: descriptions, categories, orbit layout, marquee words, optional level override | `src/data/skills.js` |
| Highlight numbers (computed from the files above) | `src/data/achievements.js` |

Placeholders are written in CAPS (`YOUR_EMAIL`, `YOUR_GITHUB`, `YOUR_LINKEDIN`, `YOUR_DATES`, `YOUR_START_YEAR`).

Project links: `'#'` or `''` hides the GitHub / Live demo button, so only real links show.
Project status: `status: 'in-progress'` shows an IN PROGRESS badge.
Case study: empty fields are hidden. Only describe features that are actually built.

## Images and resume

```
public/
└── assets/
    ├── profile.jpg            → set profileImage: '/assets/profile.jpg' in site.js
    ├── resume.pdf             → already linked as '/assets/resume.pdf'
    ├── og-image.jpg           → 1200×630 social preview (referenced in index.html)
    └── projects/
        ├── student-fullstack.jpg
        ├── bank-management.jpg
        ├── student-java.jpg
        ├── mobile-shop.jpg
        ├── chat-app.jpg
        ├── dashtrack.jpg
        ├── computer-vision.jpg
        └── file-scanner.jpg   → set each project's `image` in projects.js
```

Screenshots work best at 16:10 (e.g. 1600×1000). Missing images fall back to designed placeholders.

## Structure

```
src/
├── components/   one component per section + shared pieces
│   ├── Preloader, Navbar, CustomCursor, ScrollProgress
│   ├── Background (scroll-reactive environment), WebGLScene (hero object + particles)
│   ├── SpiralPath (scroll-drawn signature line)
│   ├── Hero, About, Skills, Marquee, Experience
│   ├── Projects → ProjectsIntro (SVG morph), FeaturedProjects (horizontal), ProjectCard
│   ├── ProjectModal (FLIP case study), Achievements, Education, Contact, Footer
│   └── SplitText, SectionHeading, MagneticButton, LiquidImage, ProjectMedia, SvgDefs
├── data/         all content
├── hooks/        useMotion (Lenis + motion prefs), useMediaQuery
├── utils/        gsap setup, shared motion state, morphable shape generators, icons
└── styles/       globals.css, animations.css, responsive.css
```

## Motion and performance notes

- Animations use transform, opacity and clip-path; one WebGL canvas for the whole page.
- Touch / small screens: no custom cursor, no tilt, fewer particles, vertical project list.
- `prefers-reduced-motion`: smooth scroll, ambient motion, parallax and pinned scenes are
  disabled; all content stays visible.
- Accent colour: change the hue in `src/styles/globals.css` (`--ah`) and the per-section
  hues in `src/components/Background.jsx`.
