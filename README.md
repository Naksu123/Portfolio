# Lemuel A. Ballaran — 3D Interactive Developer Portfolio

A modern, multi-dashboard 3D interactive portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, and **Framer Motion**.

## Dashboards & Pages
- **Home (`/`)** — Interactive 3D architectural sculpture (`HeroStage`) with domain layer switcher, personal introduction, selected projects preview, and technical skills matrix.
- **Projects (`/projects` & `/projects/:slug`)** — Category-filtered showcase and dedicated presentations for:
  1. AWS Cloud Computing Website
  2. A Little Step (Kindergarten LMS, ages 4–6)
  3. AutoValuate (Data Science)
  4. Wattipid (Mobile Application Development with interactive 3D phone mockup)
  5. NAEK Piso WiFi (Software Engineering / Inventory Management System)
- **Achievements (`/achievements`)** — Chronological timeline across High School, Senior High School, College, Academic Recognition, Certificates & Training, and Other, plus an interactive achievement snippet builder.
- **Educational Background (`/education`)** — Chronological academic journey highlighting verified 4th-Year BSIT status at University of Negros Occidental–Recoletos alongside editable historical schooling slots.
- **Hobbies (`/hobbies`)** — Editorial magazine layout with personal visual journal and contact-sheet gallery slots.
- **Contact (`/contact`)** — Verified email (`lemsballaran@gmail.com`) with one-click copy, social media directory, resume download, and accessible contact form.

## Running Locally
```bash
npm install
npm run dev
```

## Updating Content & Media
All personal data, placeholders, and asset paths live in `src/data/`:
- `src/data/profile.ts` — bio, portrait image, and technical skills
- `src/data/projects.ts` — project details, technologies, screenshots, and repository/live links
- `src/data/achievements.ts` — chronological achievements and certificate scans
- `src/data/education.ts` — school records, academic years, and school logos
- `src/data/hobbies.ts` — editorial hobby stories and personal photos
- `src/data/contact.ts` — social links and email settings

Drop real images into the corresponding directories under `public/assets/`:
- `public/assets/profile/`
- `public/assets/projects/`
- `public/assets/certificates/`
- `public/assets/education/`
- `public/assets/hobbies/`
