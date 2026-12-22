# Notes for working on La Liada

- Five Spanish games for one teacher's classes, sharing one engine (`app.js`, `app.css`, `progress.js`, `sw-core.js`): Advanced Grade 8 (root), Beginner Grades 7 and 8 (`b7/`, `b8/`), Intermediate Grade 7 (`g7/`) and Intermediate Grade 8 (`g8/`). Students use their phones.
- Spanish for jokes, buttons and what the glove says; plain English for explanations and hints. Keep the Spanish at A1 (beginner), A2 (intermediate), A2–B1 (advanced).
- Content follows the topics and grammar of *Nuevo Reporteros Internacionales 3* (advanced), *2* (intermediate) and *1* (beginner). Write original sentences: never copy text from the book.
- Questions live in `content.js` (advanced) `intermedio.js` (both intermediate apps) and `principiante.js` (both beginner apps). Never reuse or rename an item `id` (progress is saved under it).
- No student accounts or personal data unless the teacher asks; progress stays in localStorage.
- Before every push: `node tools/test.mjs` and `python3 tools/smoke.py . /tmp/smoke`, `python3 tools/smoke_profe.py . /tmp/smoke`, then look at the screenshots.
- Ship by bumping `VERSION` in every app's `sw.js`.
- When the icon changes, give the icon files a new name (index.html, manifest, sw.js): phones cache icons by address.
- `profe/` is the teacher page (English). It reads the same question files, so new questions show up there by themselves. A new app needs a line in `CLASSES` and a QR code in `profe/qr/`.
