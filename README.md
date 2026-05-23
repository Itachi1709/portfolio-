# Harshit Choudhary — Portfolio

A modern React + Vite portfolio. Dark editorial design with lime-green accents.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
# Output goes to /dist folder
```

## Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
# Follow prompts — done!
```

## Deploy to Netlify (Free)

1. Run `npm run build`
2. Drag & drop the `/dist` folder to [netlify.com/drop](https://app.netlify.com/drop)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .module.css
│   ├── Hero.jsx / .module.css
│   ├── Skills.jsx / .module.css
│   ├── Experience.jsx / .module.css
│   ├── Projects.jsx / .module.css
│   ├── Education.jsx / .module.css
│   ├── Contact.jsx / .module.css
│   └── Footer.jsx / .module.css
├── hooks/
│   └── useReveal.js       ← scroll-reveal animation hook
├── data.js                ← all your portfolio content here
├── App.jsx
├── main.jsx
└── index.css              ← global CSS variables & animations
```

## Customization

All your content lives in `src/data.js`. Edit that file to update any text, skills, projects, or experience. No need to touch the components.
