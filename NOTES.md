# NOTES: HTML Teacher handover

## Status: v0.1.2 (Beginner tier only)

Live at **https://kralnugames.com/html-teacher/** (GitHub Pages, custom domain).

8 Beginner lessons, each with: teach cards → live preview (Try it) → Spot it → Quiz.
Lesson 8 also has a "Final boss": a full game index.html in 10 sections to label.

AIs involved: **Claude** (build). **Muse** reviewed lesson 1 end to end for v0.1.2 (a review, not producing).
The credit line was left unchanged on purpose (the v0.1.2 brief said not to touch it). If Muse should be credited,
the Kralnu Standard line is "Produced with Muse, an AI by Meta." — Kris to decide.

## How things work

- **Lesson content** is all in `js/lessons.js` (the `LESSONS` array, with a comment at the top
  explaining every field). Adding Intermediate means adding objects to the array, not changing app.js.
- **Spot-it snippets** are in each lesson's `spotIt.snippet` (and lesson 8's `boss.sections[].code`).
  They are written in Kralnu style but invented; swap in real code from the games there.
- **Progress** is in localStorage under `htmlTeacher.progress`: `{ done: {lessonId: true}, last: {lesson, step, card} }`.
  Done is keyed by lesson `id`, so never rename an id.
- **Quiz**: a wrong answer shows the explanation and greys out just that option; you retry the same question.
  The lesson ticks off once all three questions have been answered correctly. Options are shuffled each time.
- **Spot it rule**: each snippet may only use tags and attributes taught in that lesson or earlier.
  Checked in v0.1.2 with a script; keep to it when swapping in real game code.
  (The lesson 8 final boss is a full game file and deliberately includes untaught lines like `<link>`,
  `<canvas>` and `<script>`, labelled by what they do.)
- **Code display**: read-only code blocks wrap long lines with a hanging indent (`codeBlock()` in app.js
  plus `.code-line` in style.css). The Try it editor wraps too.
- **Preview sandbox**: `sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"`.
  No scripts and no forms can run in it, so typed code can't break the app. Same-origin is on so
  lesson 5's image/sound load (offline too); that's only safe *because* scripts are off. Never add allow-scripts with it.
- **Lesson 3 phone simulation**: if the code has no viewport tag, the preview is drawn 980px wide and
  scaled down, like a real phone. Switched on by `preview.simulatePhone: true`.
- **Renaming the app**: change `APP_NAME` in app.js, `<title>` in index.html, and name/short_name in manifest.json.

## Installing

- Android (Chrome/Edge/Samsung): Install button on the home screen, or browser menu → Install app.
- iPhone/iPad (Safari): Share → Add to Home Screen.
- Laptop (Chrome/Edge on Windows, Mac, ChromeOS, Linux): install icon in the address bar, or the Install button.
- Mac Safari: File → Add to Dock. Desktop Firefox: can't install; use Chrome or Edge.
- The home screen shows the right tip for whichever browser it's in.
- Manifest has separate `any` and `maskable` icons, plus phone + laptop screenshots for the richer install dialog.
  Chrome's own installability check (DevTools → Application → Manifest) reports no errors.

## Changelog

- v0.1.2: plain-English lesson subtitles; code wraps instead of scrolling; Spot it snippets only use taught tags;
  retry a single quiz question; lighter/bigger secondary text; Previous/Next hidden at the ends; chevrons on
  lesson cards; Reset only enabled once the code has changed.

- v0.1.1: install help for every browser, maskable icons, install-dialog screenshots.
- v0.1.0: Beginner tier, 8 lessons.

## Release checklist

1. Bump `VERSION` (app.js) and `version.json` together
2. Bump `CACHE_NAME` in sw.js
3. Update this file

## Known limits / honest notes

- The preview pane is white, like a real browser page, even though the app is dark. That's deliberate
  (it shows what the HTML really looks like) but it is bright in a dark room.
- Lesson 5's `img/missing.png` is missing on purpose (to show alt text). It logs a 404 in the console. That's expected.
- Offline audio in lesson 5 was tested in Chromium. iOS Safari can be fussy about playing audio from a
  service-worker cache, so the ding may not play offline on iPhone (the rest works).
- Edits in the Try it box last while the app is open (they survive switching steps) but are not saved
  after closing. Reset always returns the lesson's original.
- Kralnu Standard items left out on purpose for this learning app: no Settings screen (no sound or options to set),
  no Review/Support buttons, no What's New screen yet. Add them if you want it to match the games fully.
