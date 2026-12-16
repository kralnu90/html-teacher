# HTML Teacher

Learn the HTML inside your own games, one short lesson at a time.
A free, offline-capable web app (PWA) by Kralnu Games. Phone-first, dark mode, no accounts.

## [▶ Open HTML Teacher](https://kralnugames.com/html-teacher/)

**https://kralnugames.com/html-teacher/**: works in any browser, and you can install it:

- **Android:** tap *Install the app* on the home screen, or browser menu → *Install app*
- **iPhone / iPad:** Safari → Share → *Add to Home Screen*
- **Laptop (Chrome or Edge):** click the install icon in the address bar

Also on the Kralnu Games hub: [kralnugames.com/learn](https://kralnugames.com/learn/)

**v0.1.0: Beginner tier (8 lessons).** Intermediate and Advanced come later.

## Run it

It's plain HTML/CSS/JS with no build step. Any static server works:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. (The service worker needs `http://localhost` or `https://`, not `file://`.)

## Where things are

| File | What it is |
|---|---|
| `js/lessons.js` | **All lesson content.** One array, `LESSONS`. Add lessons here. |
| `js/app.js` | Draws the screens from that data. |
| `css/style.css` | The look. |
| `index.html` | The page shell. |
| `sw.js` | Service worker: offline copy. |
| `manifest.json` | Install details (name, icons, colours). |
| `version.json` | The live version number, for the "new version available" banner. |
| `img/`, `audio/` | Icons, plus the star picture and ding sound used in lesson 5. |

Ideas, design and testing by Kris. Built with Claude, an AI by Anthropic.
Kralnu Games: [kralnugames.com](https://kralnugames.com)
