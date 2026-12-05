# Project Showcase (React + Vite + TypeScript + Tailwind)
Run: `npm install`, then `npm run dev`. Build: `npm run build` (includes type check).

- Projects: `src/data/projects.ts`. Copy one object to add a project. Empty `liveUrl`/`githubUrl` hides the button; empty detail fields hide their section.
- Thumbnails: put images in `public/images/` and set `thumbnail: "/images/name.png"`. Without one, an automatic wireframe preview is shown.
- Links and contact info: `src/config/site.ts`. Technologies: `src/data/tech.ts`.
- Deploy to Cloudflare Pages: build command `npm run build`, output directory `dist`.
