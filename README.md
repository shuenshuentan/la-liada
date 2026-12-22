# La Liada

A silly game for learning Spanish, made for a teacher's classes. Students fix broken jokes and pick endings
for small disasters, while a sarcastic rubber glove hosts the show. It runs in the phone's browser, can be
saved to the home screen like an app, and works offline.

| App | Address | Follows | Playable now |
|---|---|---|---|
| Advanced Spanish, Grade 8 | [/la-liada/](https://shuenshuentan.github.io/la-liada/) | *Nuevo Reporteros Internacionales 3* | Unit 2 |
| Intermediate Spanish, Grade 7 | [/la-liada/g7/](https://shuenshuentan.github.io/la-liada/g7/) | *Nuevo Reporteros Internacionales 2* | Units 1 and 2 |
| Intermediate Spanish, Grade 8 | [/la-liada/g8/](https://shuenshuentan.github.io/la-liada/g8/) | *Nuevo Reporteros Internacionales 2* | Units 1 and 2 |

The apps follow the books' topics and grammar, with original sentences (nothing is copied).
Each has its own icon, colour and saved progress. The two intermediate apps share the same questions for now.

## How it plays

- **Three levels per lesson:** *Elige* (pick the ending), *Arregla* (tap the wrong word) and *Escribe* (type the right word).
  6 of 8 right first time passes a level and opens the next. After all nine, the unit's final round opens.
- **Repaso:** short revision windows. They open the first time a student starts a lesson, after two misses on the same thing, and from any *Repaso* button. Reading them is free.
- **¡Ojo!:** an eye that points out grammar exceptions, inside the game and on its own page.
- **Ronda de hoy:** 8 questions, about 5 minutes, mixing new ones with ones they got wrong before.
- **Mi progreso:** each skill shows *Ni idea*, *Casi* or *Lo tienes*.
- Units without questions show as *Pronto* (coming soon).

**For teachers:** add `?profe` to any address (for example `/la-liada/g7/?profe`) to open every level and look around.

Not yet: the live class game, the teacher page, and listening tasks.

## How skills are scored

Only the first try at a question counts, and a hint makes it count as wrong.

- **A good day** for a skill (at least 2 right and at least 2 in every 3 right) moves it up one step.
- **A bad day** (fewer than half right) moves it down one step.
- After three good days it's **Lo tienes**. Playing ten rounds in one evening still only counts as one day.
- Skills come back after 1 day, then 2, then 14 once they're *Lo tienes*.

The rules are in `progress.js`.

## Adding or changing questions

- Advanced: `content.js`. Intermediate, both grades: `intermedio.js`. The comment at the top of each explains the formats.
- To give one intermediate grade its own questions, put them in `g7/content.js` or `g8/content.js`.
- Never reuse or rename an `id`, because progress is saved under it.
- To open another unit, write its questions, revision windows and ¡Ojo! cards, give each lesson its skill list and set `ready: true`.
- Run `node tools/test.mjs` afterwards: it checks every question is complete.

## Students' data

Progress stays in the browser on each student's phone. Nothing is sent anywhere, and there are no accounts.
*Mi progreso* has buttons to save a copy and restore it, which helps because iOS can clear website data for apps that go unused for a long time.

## Hosting

Plain HTML, CSS and JavaScript, with no build step, hosted free on GitHub Pages:
**Settings › Pages › Deploy from a branch › `main` / root**.

When you change files, bump `VERSION` in `sw.js`, `g7/sw.js` and `g8/sw.js` so phones pick up the new version.

## Install on a phone

Open the site in Safari (iPhone) or Chrome (Android), then choose **Share › Add to Home Screen**.

## Checking changes

- `node tools/test.mjs` checks the questions and the level rules.
- `pip install playwright && python3 tools/smoke.py . /tmp/smoke` plays all three apps on phone-sized screens, fails on any page error, and saves screenshots.

## Credits

Font: [Rubik](https://github.com/googlefonts/rubik), SIL Open Font License (`fonts/OFL.txt`).
