# Heet Gohil portfolio

A responsive React portfolio for Heet Gohil, a Creative Developer and Computer Engineering student. It includes selected projects, about information, learning journey, skills, and contact details. The project and profile content is maintained in \`src/data/portfolioData.js\`.

## Run locally

Install dependencies, then start the Vite server:

\`\`\`bash
npm install
npm start
\`\`\`

Open the local URL printed by Vite, usually \`http://localhost:5173\`. \`npm run dev\` is also available. Do not open \`index.html\` through VS Code **Go Live**: the React source needs Vite to compile JSX.

## Build and preview

\`\`\`bash
npm run build
npm run preview
\`\`\`

## GitHub Pages

The included GitHub Actions workflow builds and deploys on pushes to \`main\`. The Vite base path is set for a repository named \`portfolio\`.

## Project structure

\`\`\`text
.
├── .github/workflows/deploy.yml
├── public/images/
├── src/
│   ├── components/
│   ├── data/portfolioData.js
│   ├── App.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
\`\`\`
