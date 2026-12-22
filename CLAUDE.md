# Notes for working on La Liada

- A Spanish game for a Grade 8 advanced class, built for their teacher. Students use their phones.
- Spanish for jokes, buttons and what the glove says; plain English for explanations and hints. Keep the Spanish at A2–B1.
- Content follows the topics and grammar of *Nuevo Reporteros Internacionales 3*. Write original sentences: never copy text from the book.
- Questions live in `content.js`. Never reuse or rename an item `id` (progress is saved under it).
- No student accounts or personal data unless the teacher asks; progress stays in localStorage.
- Before every push: `node tools/test.mjs` and `python3 tools/smoke.py . /tmp/smoke`, then look at the screenshots.
- Ship by bumping `VERSION` in `sw.js`.
- When the icon changes, give the icon files a new name (index.html, manifest, sw.js): phones cache icons by address.
