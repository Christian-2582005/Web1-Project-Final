# Personal Website - Web Programming I Final Project

Christian Anugrah Pay Karamoy | NIM 2582005 | Information Systems, Universitas Advent Indonesia

## Pages
- `index.html` - Home
- `about.html` - About Me
- `portfolio.html` - Project Portfolio
- `grade.html` - Student Grade Management System
- `registration.html` - Registration Form

## Technology
HTML5, Tailwind CSS v4 (compiled build), Vanilla JavaScript (DOM manipulation and events).

## Folder structure
```
assets/
  css/   input.css (Tailwind source), output.css (compiled)
  js/    main.js, grade.js, registration.js
  images/
```

## Run locally
Open `index.html` in a browser. The compiled `assets/css/output.css` is included.

## Rebuild Tailwind CSS (only after changing classes)
```
npm install
npm run build
```
Use `npm run watch` while editing.

## Deploy
1. Push this folder to a GitHub repository (`node_modules` is ignored).
2. Import the repository in Vercel, Netlify, or GitHub Pages (no build step needed, the root folder is the site).
3. Connect your registered personal domain and enable HTTPS.

## Credits
Heading font: Anton, used under the SIL Open Font License (see assets/fonts/OFL.txt).
