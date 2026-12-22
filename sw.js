// Bump VERSION when any file changes, so phones pick it up. (The other apps have their own sw.js.)
const NAME = 'laliada-', VERSION = 'v5';
const SHELL = ['./', 'index.html', 'content.js', 'app.css', 'app.js', 'progress.js', 'fonts/rubik.woff2', 'manifest.webmanifest', 'icons/icon-192-g8.png', 'icons/icon-512-g8.png', 'icons/apple-touch-icon-g8.png'];
importScripts('sw-core.js');
