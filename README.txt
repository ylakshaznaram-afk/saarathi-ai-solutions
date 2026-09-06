Saarathi AI — static site build
Generated 2026-09-04 from the Design Component sources.

Pages: index.html, services.html, case-studies.html, about.html, contact.html
Support files: support.js, saarathi-scenes.css/.js, hero-ecosystem.html,
agent-lattice-3d.html, mobile.css/.js, hero-motion.js, ds/

To deploy: upload the WHOLE contents of this folder (keeping the _ds folder
structure) to any static host — Netlify drop, Vercel, GitHub Pages, Cloudflare
Pages, or a plain /public_html on shared hosting. No build step, no server code.

Notes
- Needs an internet connection on first load: React and the fonts come from a CDN.
- There are no photographs and no image placeholders. Every section visual is
  drawn as animated SVG by saarathi-scenes.js from a shared vocabulary, so the
  build ships no image files and makes no image requests.
- The contact form composes an email in the visitor's mail client. For real
  submissions, point it at a form service (Formspree, Netlify Forms) instead.
