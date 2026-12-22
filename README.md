# La Liada

A silly game for learning Spanish, made for a Grade 8 advanced class. Students fix broken jokes
and pick endings for small disasters, while a sarcastic rubber glove hosts the show.
It follows the units of *Nuevo Reporteros Internacionales 3* in topic and grammar, with original
sentences (nothing is copied from the book).

It runs in the phone's browser and can be saved to the home screen like an app. It works offline.

## What's in this first version

- **Unit 2, Historias**, playable: three lessons and a final round, 60 questions.
  - Lesson 1, books and series: *que, donde*
  - Lesson 2, anecdotes: *abría o abrió*, *estaba durmiendo*
  - Lesson 3, legends: *mientras, de repente, al llegar*
  - Words from the unit run through all three.
- **Two games:** *Este chiste está roto* (tap the wrong word) and *Acaba el desastre* (pick the ending that works).
- **Ronda de hoy:** 8 questions, about 5 minutes. Mostly the current lesson, plus a few they got wrong before.
- **Mi nivel:** each skill shows *Ni idea*, *Casi* or *Lo tienes*.
- Units 1 and 3–6 show as *Pronto* (coming soon).

Not yet: the live class game, the teacher page, and listening or writing tasks.

## How levels work

Only the first try at a question counts, and a hint makes it count as wrong.

- **A good day** for a skill (at least 2 right and at least 2 in every 3 right) moves it up one step.
- **A bad day** (fewer than half right) moves it down one step.
- After three good days it's **Lo tienes**. Playing ten rounds in one evening still only counts as one day.
- Skills come back after 1 day, then 2, then 14 once they're *Lo tienes*.
- The final round opens when all three lessons are at least *Casi*.

The rules are in `progress.js`.

## Adding or changing questions

All questions are in `content.js`, and the comment at the top explains the two formats.
Never reuse or rename an `id`, because progress is saved under it.
Run `node tools/test.mjs` afterwards: it checks every question is complete.

To open another unit, write its questions, give each lesson its skill list (as Unit 2 does) and set `ready: true`.

## Students' data

Progress stays in the browser on each student's phone. Nothing is sent anywhere, and there are no accounts.
*Mi nivel* has buttons to save a copy and restore it, which helps because iOS can clear website data for apps that go unused for a long time.

## Hosting

Plain HTML, CSS and JavaScript, with no build step, hosted free on GitHub Pages:
**Settings › Pages › Deploy from a branch › `main` / root**.

When you change files, bump `VERSION` in `sw.js` (for example `laliada-v2`) so phones pick up the new version.

## Install on a phone

Open the site in Safari (iPhone) or Chrome (Android), then choose **Share › Add to Home Screen**.

## Checking changes

- `node tools/test.mjs` checks the questions and the level rules.
- `pip install playwright && python3 tools/smoke.py . /tmp/smoke` plays a full round on a phone-sized screen, fails on any page error, and saves screenshots.

## Credits

Font: [Rubik](https://github.com/googlefonts/rubik), SIL Open Font License (`fonts/OFL.txt`).
