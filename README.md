<p align="center"><img src="images/icon.svg" width="110" alt=""></p>
<h1 align="center">kakueki.app</h1>
<p align="center">The home of <a href="https://github.com/wittywilla/Kakueki">Kakueki</a> (各駅), a free, self-hosted way to learn Japanese one stop at a time.</p>

This is the website. The app and its server live in [the main repository](https://github.com/wittywilla/Kakueki).

Like the app, this site is built with heavy use of AI: most of its code, words and pictures.

[♥ Support Kakueki](https://github.com/sponsors/wittywilla)

## What's here

| | |
|---|---|
| `src/` | The pages, pictures, styles, animations and sounds made in code |
| `src/downloads.mjs` | The Download page's list. It's made from the newest release's files, so new ones appear by themselves |
| `demo/` | The demo: the real app with a small part of the course, running entirely in the browser |
| `sounds/` | Train sounds from a public-domain recording |
| `tools/listening.mjs` | Cuts the app's speech model into pieces for the demo, in `demo/listening/` |
| `tools/sync-app.mjs` | Copies a newer version of the app into the demo |
| `tools/audit.mjs` | Checks pages in Chrome for contrast, names, headings, touch size and more |

## See it on your computer

You need [Node.js](https://nodejs.org) 22 or later. There's nothing else to install.

```bash
node build.mjs --preview
```

Then open <http://localhost:4174>. [UPDATING.md](UPDATING.md) explains how changes go online.

## Accessibility

The site works with a keyboard, follows your device's reduced motion setting, and has its own pause button. Sound is off until you turn it on. If something gets in your way, please [open an issue](https://github.com/wittywilla/kakueki.app/issues).

## Licence

Code is under [MPL 2.0](LICENSE). Words and pictures are under [CC BY-SA 4.0](LICENSE-CONTENT). The [credits](https://kakueki.app/credits/) list work by others.
