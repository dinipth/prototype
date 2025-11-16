# Dojo Prototype (React)

This is a ready-to-run front-end prototype for a martial-arts profile & syllabus viewer.

## Features
- Frontend-only login (no backend). Use:
  - Faas / brown
  - Dharshak / purple
  - Aysha / orange
- Responsive profile pages with user avatar, belt, last test.
- Syllabus components and placeholders for videos/PDFs.
- Navbar with logout, animations using Framer Motion.
- Background SVG and SVG avatars in `public/images`.

## How to run locally

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm start
```

3. To deploy to GitHub Pages:
- Edit `package.json` `homepage` to your repo URL: `https://your-username.github.io/my-prototype`
- Build & deploy:
```bash
npm run deploy
```

Replace placeholder media in `public/syllabus` and avatar images in `public/images` with real assets as needed.
