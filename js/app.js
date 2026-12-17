/* =====================================================================
   HTML Teacher — app code
   =====================================================================
   This file draws the screens. It doesn't contain any teaching content:
   that all lives in js/lessons.js (the LESSONS array).

   Map of this file:
     1. Settings            — name, version, pass mark
     2. Saving progress     — localStorage
     3. Small helpers       — making elements, formatting text, colouring code
     4. Navigation          — which screen to show (uses the # part of the URL)
     5. Home screen
     6. Lesson screen       — header, step tabs, and each step:
          Learn (cards) · Try it (live preview) · Spot it · Final boss · Quiz
     7. Install + update prompts
     8. Start-up
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. SETTINGS
   --------------------------------------------------------------------- */

// The app's name. Change it here, in index.html's <title>, and in
// manifest.json ("name" and "short_name") — those three places.
const APP_NAME = 'HTML Teacher';

// Bump this together with version.json and the cache name in sw.js.
const VERSION = '0.1.2';

// How long to wait after the last keypress before refreshing the preview,
// in milliseconds. Short enough to feel live, long enough not to flicker.
const PREVIEW_DELAY = 300;

// The key progress is saved under in localStorage.
const STORAGE_KEY = 'htmlTeacher.progress';

// What each tap-to-insert button puts into the code box.
// [text before the cursor, text after the cursor]
// Tags that aren't listed here get a plain pair: <tag> and </tag>.
const TAG_SNIPPETS = {
  br:     ['<br>', ''],
  a:      ['<a href="">', '</a>'],
  img:    ['<img src="', '" alt="">'],
  input:  ['<input type="', '">'],
  meta:   ['<meta name="', '" content="">'],
  label:  ['<label for="">', '</label>'],
  audio:  ['<audio src="', '" controls></audio>'],
  video:  ['<video src="', '" controls></video>'],
};


/* ---------------------------------------------------------------------
   2. SAVING PROGRESS
   ---------------------------------------------------------------------
   Progress looks like this:
     {
       done: { tags: true, skeleton: true },          // lessons passed
       last: { lesson: 'meta', step: 'try', card: 0 }  // where I left off
     }
   localStorage can fail (private browsing, storage full), so every read
   and write is wrapped in try/catch: the app keeps working, it just
   can't remember. */

let progress = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.done === 'object') return saved;
  } catch (e) { /* nothing saved yet, or unreadable — start fresh */ }
  return { done: {}, last: null };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) { /* can't save — not worth interrupting the lesson for */ }
}

function isDone(lessonId) {
  return progress.done[lessonId] === true;
}

function countDone() {
  return LESSONS.filter(lesson => isDone(lesson.id)).length;
}


/* ---------------------------------------------------------------------
   3. SMALL HELPERS
   --------------------------------------------------------------------- */

// el('button', { class: 'btn', onclick: fn }, 'Play')
// makes <button class="btn">Play</button> with a click handler.
// Children can be text, other elements, arrays of those, or null (skipped).
function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else if (key === 'html') node.innerHTML = value;   // only ever used with escaped text
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(child));
  }
  return node;
}

// Turn < > & " into their safe versions so text shows as text,
// instead of being treated as real HTML.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// The lesson text uses two tiny bits of formatting:
//   `code`  -> shown as code
//   **bold** -> bold
// The text is escaped FIRST, so any HTML in it shows as text, never runs.
function formatText(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

// A card body is a list of paragraphs. Lines starting with "- " are
// bullet points; neighbouring bullets are gathered into one list.
function renderParagraphs(paragraphs) {
  const parts = [];
  let list = null;
  for (const text of paragraphs) {
    if (text.startsWith('- ')) {
      if (!list) { list = el('ul'); parts.push(list); }
      list.append(el('li', { html: formatText(text.slice(2)) }));
    } else {
      list = null;
      parts.push(el('p', { html: formatText(text) }));
    }
  }
  return parts;
}

// Colour in a piece of HTML code so it's easier to read:
// tag names in one colour, attribute names in another, values in a third.
// It works by finding every tag (anything from < to >) and comment, and
// escaping everything in between.
function highlight(code) {
  const tagOrComment = /<!--[\s\S]*?-->|<\/?[A-Za-z!][^>]*>/g;
  let html = '';
  let lastEnd = 0;
  for (const match of code.matchAll(tagOrComment)) {
    html += escapeHtml(code.slice(lastEnd, match.index));
    html += match[0].startsWith('<!--')
      ? '<span class="hl-comment">' + escapeHtml(match[0]) + '</span>'
      : highlightTag(match[0]);
    lastEnd = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(lastEnd));
}

function highlightTag(tag) {
  // Split a tag like <a href="x"> into: "<", "a", ' href="x"', ">"
  const parts = tag.match(/^(<\/?)([A-Za-z!][\w-]*)([\s\S]*?)(\/?>)$/);
  if (!parts) return escapeHtml(tag);
  const [, open, name, rest, close] = parts;
  // Colour attribute names, and their "values" when they have one.
  const attrs = escapeHtml(rest).replace(
    /([\w:-]+)(?:=(&quot;[\s\S]*?&quot;))?/g,
    (all, attrName, value) =>
      '<span class="hl-attr">' + attrName + '</span>' +
      (value ? '=<span class="hl-value">' + value + '</span>' : '')
  );
  return '<span class="hl-tag">' + escapeHtml(open) + name + '</span>' + attrs +
         '<span class="hl-tag">' + escapeHtml(close) + '</span>';
}

// A read-only block of code. Long lines wrap instead of scrolling sideways.
// Each line is its own block, so a wrapped line can keep its indentation:
// the line starts at its own indent, and any wrapped part sits a little
// further in (a "hanging indent"), so you can still see the shape of the code.
// The real leading spaces are kept (so copying the code keeps its shape);
// the CSS for .code-line uses --indent to line the wrapped part up.
function codeBlock(code) {
  const lines = code.split('\n').map(line => {
    const indent = line.length - line.trimStart().length;   // leading spaces
    return el('span', {
      class: 'code-line',
      style: '--indent:' + indent + 'ch',
      html: (' '.repeat(indent) + highlight(line.trimStart())) || ' ',   // ' ' keeps blank lines
    });
  });
  return el('pre', { class: 'code' }, el('code', {}, lines));
}

// Shuffle a copy of a list (Fisher–Yates shuffle). Used so the right
// answer isn't always in the same place when you retry a quiz.
function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


/* ---------------------------------------------------------------------
   4. NAVIGATION
   ---------------------------------------------------------------------
   The screen shown is decided by the # part of the address:
     #/                    -> home
     #/lesson/meta/try     -> lesson "meta", on the "try" step
   Using the address means the phone's Back button works as expected. */

const app = document.getElementById('app');

// Names shown on the step tabs.
const STEP_NAMES = { learn: 'Learn', try: 'Try it', spot: 'Spot it', boss: 'Final boss', quiz: 'Quiz' };

// The steps a lesson has. The final boss only appears if the lesson has one.
function stepsFor(lesson) {
  return lesson.boss ? ['learn', 'try', 'spot', 'boss', 'quiz'] : ['learn', 'try', 'spot', 'quiz'];
}

function go(hash) {
  location.hash = hash;
}

function lessonHash(lesson, step) {
  return '#/lesson/' + lesson.id + '/' + (step || 'learn');
}

function render() {
  window.onresize = null;   // the Try it step sets this; clear it when leaving
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const lessonIndex = LESSONS.findIndex(lesson => lesson.id === parts[1]);

  if (parts[0] === 'lesson' && lessonIndex !== -1) {
    const lesson = LESSONS[lessonIndex];
    const step = stepsFor(lesson).includes(parts[2]) ? parts[2] : 'learn';
    renderLesson(lessonIndex, step);
  } else {
    renderHome();
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);


/* ---------------------------------------------------------------------
   5. HOME SCREEN
   --------------------------------------------------------------------- */

function renderHome() {
  document.title = APP_NAME;
  const done = countDone();
  const allDone = done === LESSONS.length;

  // "Carry on" only appears once there's somewhere to carry on from.
  const last = progress.last && LESSONS.find(lesson => lesson.id === progress.last.lesson);
  const carryOn = last
    ? el('button', { class: 'btn primary big', onclick: () => go(lessonHash(last, progress.last.step)) },
        el('span', { class: 'btn-title' }, 'Carry on where I left off'),
        el('span', { class: 'btn-sub' },
          'Lesson ' + (LESSONS.indexOf(last) + 1) + ': ' + last.title + ' · ' + STEP_NAMES[progress.last.step]))
    : el('button', { class: 'btn primary big', onclick: () => go(lessonHash(LESSONS[0])) },
        el('span', { class: 'btn-title' }, 'Start lesson 1'),
        el('span', { class: 'btn-sub' }, LESSONS[0].title));

  const lessonList = el('ol', { class: 'lesson-list' },
    LESSONS.map((lesson, i) =>
      el('li', {},
        el('button', {
          class: 'lesson-item' + (isDone(lesson.id) ? ' done' : ''),
          onclick: () => go(lessonHash(lesson)),
        },
          el('span', { class: 'lesson-badge', 'aria-hidden': 'true' }, isDone(lesson.id) ? '✓' : String(i + 1)),
          el('span', { class: 'lesson-text' },
            el('span', { class: 'lesson-title' }, lesson.title),
            el('span', { class: 'lesson-summary' }, lesson.summary),
            isDone(lesson.id) ? el('span', { class: 'visually-hidden' }, ' (done)') : null),
          el('span', { class: 'lesson-chevron', 'aria-hidden': 'true' }, '›')
        ))));

  app.replaceChildren(
    el('header', { class: 'home-header' },
      el('h1', { class: 'app-name' }, APP_NAME),
      el('p', { class: 'tagline' }, 'Learn the HTML inside your own games, one short lesson at a time.')),

    carryOn,

    el('section', { class: 'tier' },
      el('div', { class: 'tier-head' },
        el('h2', {}, 'Beginner'),
        el('span', { class: 'tier-count' }, done + ' of ' + LESSONS.length + ' done')),
      el('div', { class: 'progress-bar', role: 'progressbar', 'aria-valuemin': 0,
                  'aria-valuemax': LESSONS.length, 'aria-valuenow': done },
        el('div', { class: 'progress-fill', style: 'width:' + (done / LESSONS.length * 100) + '%' })),
      lessonList,
      el('p', { class: 'coming-later' }, 'Intermediate and Advanced — coming later')),

    el('section', { class: 'exit-test' + (allDone ? ' ready' : '') },
      el('h2', {}, allDone ? 'Beginner done — time for the exit test' : 'Beginner exit test'),
      el('p', {}, EXIT_TEST),
      el('p', { class: 'small' }, allDone
        ? 'Pick a game, open its index.html, and talk it through.'
        : 'This is what “done” looks like. Pass all 8 lessons first.')),

    installArea() || '',   // '' rather than null: replaceChildren would print "null"

    el('footer', { class: 'app-footer' },
      el('p', {}, 'Ideas, design and testing by Kris. Built with Claude, an AI by Anthropic.'),
      el('p', {}, 'Kralnu Games — ',
        el('a', { href: 'https://kralnugames.com', target: '_blank', rel: 'noopener' }, 'kralnugames.com')),
      el('p', { class: 'footer-row' },
        el('span', { class: 'version' }, 'v' + VERSION),
        el('button', { class: 'link-btn', onclick: resetProgress }, 'Reset my progress')))
  );
}

function resetProgress() {
  if (!confirm('Wipe all your ticks and start again from lesson 1?')) return;
  progress = { done: {}, last: null };
  saveProgress();
  renderHome();
}


/* ---------------------------------------------------------------------
   6. LESSON SCREEN
   --------------------------------------------------------------------- */

// Which teach card is showing, per lesson (kept while the app is open).
const cardIndex = {};
// Any edits made in the Try it box, per lesson (kept while the app is open,
// so flicking between steps doesn't lose them; Reset clears them).
const editedCode = {};

function renderLesson(lessonIndex, step) {
  const lesson = LESSONS[lessonIndex];
  const steps = stepsFor(lesson);
  const prev = LESSONS[lessonIndex - 1];
  const next = LESSONS[lessonIndex + 1];

  // Remember where I am, for the home screen's "Carry on" button.
  if (cardIndex[lesson.id] === undefined) {
    cardIndex[lesson.id] = (progress.last && progress.last.lesson === lesson.id) ? (progress.last.card || 0) : 0;
  }
  rememberPlace(lesson, step);

  document.title = lesson.title + ' · ' + APP_NAME;

  const topBar = el('nav', { class: 'top-bar', 'aria-label': 'Lesson navigation' },
    el('button', { class: 'icon-btn', onclick: () => go('#/'), 'aria-label': 'Home' }, '⌂ Home'),
    el('span', { class: 'top-count' }, 'Lesson ' + (lessonIndex + 1) + ' of ' + LESSONS.length),
    el('span', { class: 'top-arrows' },
      // No previous lesson on lesson 1, no next on the last one: hide them, don't grey them out.
      prev ? el('button', { class: 'icon-btn', 'aria-label': 'Previous lesson',
                            onclick: () => go(lessonHash(prev)) }, '‹') : null,
      next ? el('button', { class: 'icon-btn', 'aria-label': 'Next lesson',
                            onclick: () => go(lessonHash(next)) }, '›') : null));

  const tabs = el('div', { class: 'step-tabs', role: 'tablist' },
    steps.map((s, i) =>
      el('button', {
        class: 'step-tab' + (s === step ? ' current' : ''),
        role: 'tab',
        'aria-selected': s === step ? 'true' : 'false',
        onclick: () => go(lessonHash(lesson, s)),
      }, (i + 1) + '. ' + STEP_NAMES[s] + (s === 'quiz' && isDone(lesson.id) ? ' ✓' : ''))));

  const stepDrawers = { learn: renderLearn, try: renderTry, spot: renderSpot, boss: renderBoss, quiz: renderQuiz };

  app.replaceChildren(
    topBar,
    el('header', { class: 'lesson-header' },
      el('p', { class: 'eyebrow' }, lesson.tier + ' · Lesson ' + (lessonIndex + 1)),
      el('h1', {}, lesson.title)),
    tabs,
    el('section', { class: 'step' }, stepDrawers[step](lesson, lessonIndex))
  );
}

function rememberPlace(lesson, step) {
  progress.last = { lesson: lesson.id, step: step, card: cardIndex[lesson.id] || 0 };
  saveProgress();
}

// The big "next" button at the bottom of each step.
function nextStepButton(lesson, step, label) {
  const steps = stepsFor(lesson);
  const nextStep = steps[steps.indexOf(step) + 1];
  return el('button', { class: 'btn primary next-btn', onclick: () => go(lessonHash(lesson, nextStep)) },
    (label || 'Next: ' + STEP_NAMES[nextStep]) + ' →');
}


/* --- Step 1: Learn (teach cards, one at a time) --------------------- */

function renderLearn(lesson) {
  const box = el('div');

  function drawCard() {
    const i = cardIndex[lesson.id];
    const card = lesson.cards[i];
    const isLast = i === lesson.cards.length - 1;

    box.replaceChildren(
      el('p', { class: 'card-count' }, 'Card ' + (i + 1) + ' of ' + lesson.cards.length),
      el('article', { class: 'teach-card' },
        el('h2', {}, card.title),
        renderParagraphs(card.body),
        card.example ? codeBlock(card.example) : null),
      el('div', { class: 'card-dots', 'aria-hidden': 'true' },
        lesson.cards.map((c, n) => el('span', { class: 'dot' + (n === i ? ' on' : '') }))),
      el('div', { class: 'card-nav' },
        i > 0 ? el('button', { class: 'btn', onclick: () => turnCard(-1) }, '← Back') : null,
        isLast
          ? nextStepButton(lesson, 'learn', 'Try it yourself')
          : el('button', { class: 'btn primary', onclick: () => turnCard(1) }, 'Next card →'))
    );
  }

  function turnCard(direction) {
    cardIndex[lesson.id] += direction;
    rememberPlace(lesson, 'learn');
    drawCard();
    box.scrollIntoView({ block: 'start' });
  }

  drawCard();
  return box;
}


/* --- Step 2: Try it (the live preview) ------------------------------ */

function renderTry(lesson) {
  const preview = lesson.preview;
  const original = preview.code;

  // The code box. Phone keyboards love to "help" by capitalising and
  // autocorrecting — all switched off, because that ruins code.
  const editor = el('textarea', {
    class: 'editor',
    spellcheck: 'false',
    autocapitalize: 'off',
    autocomplete: 'off',
    autocorrect: 'off',
    'aria-label': 'HTML code. Edit it and the preview below updates.',
  });
  editor.value = editedCode[lesson.id] !== undefined ? editedCode[lesson.id] : original;

  // The preview frame. "sandbox" puts it in a locked box:
  //  - no allow-scripts: nothing in it can run JavaScript, so no code typed
  //    here can ever reach out and break the app.
  //  - allow-same-origin: lets it load the lesson's pictures and sounds from
  //    this app (also when offline). Safe here because scripts are off.
  //  - allow-popups(+escape): links open in a new, normal browser tab.
  //  - forms are NOT allowed, so tapping a form's button can't reload anything.
  const frame = el('iframe', {
    class: 'preview-frame',
    title: 'Live preview of your HTML',
    sandbox: 'allow-same-origin allow-popups allow-popups-to-escape-sandbox',
  });
  const tabTitle = el('span', { class: 'fake-tab-title' });
  const phoneNote = el('p', { class: 'phone-note', hidden: true },
    'No viewport tag, so this is drawn 980px wide and shrunk to fit — just like a real phone would.');
  const frameBox = el('div', { class: 'preview-box' }, frame);

  // Redraw the preview from whatever's in the code box.
  function updatePreview() {
    const code = editor.value;
    frame.srcdoc = prepareForPreview(code);

    // Show the <title> in the pretend browser tab above the preview.
    const title = code.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    tabTitle.textContent = title && title[1].trim() ? title[1].trim() : '(no title)';

    // Lesson 3 copies what a phone does when the viewport tag is missing.
    const hasViewport = /<meta[^>]*name\s*=\s*["']?viewport[^>]*width\s*=\s*device-width/i.test(code);
    const simulate = preview.simulatePhone && !hasViewport;
    phoneNote.hidden = !simulate;
    sizeFrame(simulate);
  }

  // Normal: the frame fills the box. Simulating a phone with no viewport tag:
  // make the frame 980px wide (what phones pretend to be), then shrink it
  // with a CSS transform until it fits the box.
  function sizeFrame(simulate) {
    if (simulate) {
      const scale = frameBox.clientWidth / 980;
      frame.style.width = '980px';
      frame.style.height = (frameBox.clientHeight / scale) + 'px';
      frame.style.transform = 'scale(' + scale + ')';
    } else {
      frame.style.width = '';
      frame.style.height = '';
      frame.style.transform = '';
    }
  }

  // Update as you type, but wait until you pause for a moment
  // (that pause is the "debounce").
  let timer = null;
  editor.addEventListener('input', () => {
    editedCode[lesson.id] = editor.value;
    updateResetButton();
    clearTimeout(timer);
    timer = setTimeout(updatePreview, PREVIEW_DELAY);
  });

  const resetBtn = el('button', {
    class: 'btn reset-btn',
    onclick: () => {
      editor.value = original;
      delete editedCode[lesson.id];
      updateResetButton();
      updatePreview();
    },
  }, '↺ Reset');

  // Reset only works once you've changed something, so a stray tap on it
  // can't wipe your edits when there's nothing to reset.
  function updateResetButton() {
    resetBtn.disabled = editor.value === original;
  }
  updateResetButton();

  // The tap-to-insert buttons.
  const tagButtons = preview.tags.map(tag =>
    el('button', {
      class: 'tag-btn',
      'aria-label': 'Insert ' + tag + ' tag',
      // Stop the tap from taking focus away from the code box, so the
      // cursor stays put and the phone keyboard doesn't flicker shut.
      onpointerdown: event => event.preventDefault(),
      onmousedown: event => event.preventDefault(),
      onclick: () => {
        insertTag(editor, tag);
        editedCode[lesson.id] = editor.value;
        updateResetButton();
        updatePreview();
      },
    }, '<' + tag + '>'));

  // Keep the shrunk phone view the right size if the screen is rotated.
  window.onresize = () => updatePreview();

  const box = el('div', {},
    el('p', { class: 'step-intro' }, 'Edit the code. The preview underneath updates as you type. Break it — once you’ve changed something, Reset puts it back.'),
    el('div', { class: 'toolbar' },
      el('div', { class: 'tag-row', role: 'group', 'aria-label': 'Insert a tag' }, tagButtons),
      resetBtn),
    editor,
    el('div', { class: 'preview-head' },
      el('span', { class: 'preview-label' }, 'Preview'),
      el('span', { class: 'fake-tab', title: 'The page title shows here, like a browser tab' }, tabTitle)),
    frameBox,
    phoneNote,
    el('div', { class: 'try-this' },
      el('h2', {}, 'Try this'),
      el('ul', {}, preview.tryThis.map(text => el('li', { html: formatText(text) })))),
    nextStepButton(lesson, 'try')
  );

  // The box has to be on the page before it has a size, so draw the
  // first preview just after it's been added.
  requestAnimationFrame(updatePreview);
  return box;
}

// Put a tag into the code box at the cursor, with the cursor left
// between the opening and closing tags ready to type.
// If some text is selected, it gets wrapped in the tag instead.
function insertTag(editor, tag) {
  const [before, after] = TAG_SNIPPETS[tag] || ['<' + tag + '>', '</' + tag + '>'];
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const selected = editor.value.slice(start, end);
  editor.value = editor.value.slice(0, start) + before + selected + after + editor.value.slice(end);
  const cursor = start + before.length + selected.length;
  editor.focus();
  editor.setSelectionRange(cursor, cursor);
}

// Add one line to the code before it goes in the preview, without changing
// what you see in the code box: <base target="_blank"> makes every link
// open in a new tab, instead of replacing the preview with a website.
// It goes just inside <head> (or after the doctype), because anything
// placed before <!DOCTYPE html> would switch the page into quirks mode.
function prepareForPreview(code) {
  const base = '<base target="_blank">';
  if (/<head[^>]*>/i.test(code)) return code.replace(/<head[^>]*>/i, match => match + base);
  if (/<!DOCTYPE[^>]*>/i.test(code)) return code.replace(/<!DOCTYPE[^>]*>/i, match => match + base);
  return base + code;
}


/* --- Shared: a multiple-choice question ------------------------------
   Used by both Spot it and the Quiz. A wrong answer is greyed out and you
   simply try the same question again, as many times as you like.
     explainWrong: true  -> Quiz. A wrong answer shows the explanation too.
     explainWrong: false -> Spot it. A wrong answer just says "try again".
   onSolved() is called once, when the right answer is found. */

function multipleChoice(question, number, explainWrong, onSolved) {
  const feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });

  // Shuffle the order the options are shown in, but remember each
  // option's original position, since that's what `answer` refers to.
  const order = shuffled(question.options.map((text, index) => index));

  const buttons = order.map(index =>
    el('button', { class: 'option', onclick: event => choose(index, event.currentTarget) },
      el('span', { html: formatText(question.options[index]) })));

  function choose(index, button) {
    if (index === question.answer) {
      button.classList.add('right');
      feedback.className = 'feedback right';
      feedback.innerHTML = '<strong>Yes!</strong> ' + formatText(question.explain);
      buttons.forEach(b => (b.disabled = true));
      if (onSolved) onSolved();
    } else {
      button.classList.add('wrong');
      button.disabled = true;           // that one's ruled out; pick again
      feedback.className = 'feedback wrong';
      feedback.innerHTML = explainWrong
        ? '<strong>Not quite.</strong> ' + formatText(question.explain) + ' Have another go.'
        : 'Not that one — have another look and try again.';
    }
  }

  return el('div', { class: 'question' },
    el('p', { class: 'question-text', html: '<span class="q-num">' + number + '.</span> ' + formatText(question.question) }),
    question.code ? codeBlock(question.code) : null,
    el('div', { class: 'options' }, buttons),
    feedback);
}


/* --- Step 3: Spot it in your own games ------------------------------ */

function renderSpot(lesson) {
  const spot = lesson.spotIt;
  return el('div', {},
    el('p', { class: 'step-intro' }, spot.intro),
    codeBlock(spot.snippet),
    spot.questions.map((q, i) => multipleChoice(q, i + 1, false)),
    nextStepButton(lesson, 'spot'));
}


/* --- Step 3b: Final boss (only lessons that have one) ----------------
   Each section of a full file gets a dropdown of labels. Pick one for
   every section, then check. */

function renderBoss(lesson) {
  const boss = lesson.boss;
  const labels = shuffled(boss.sections.map(section => section.label));
  const result = el('div', { class: 'feedback', 'aria-live': 'polite' });

  const pickers = boss.sections.map((section, i) => {
    const select = el('select', { class: 'boss-select', 'aria-label': 'Label for section ' + (i + 1) },
      el('option', { value: '' }, 'Pick a label…'),
      labels.map(label => el('option', { value: label }, label)));
    const mark = el('span', { class: 'boss-mark', 'aria-live': 'polite' });
    select.addEventListener('change', () => { mark.textContent = ''; select.classList.remove('right', 'wrong'); });
    return { section, select, mark };
  });

  function check() {
    let right = 0;
    for (const { section, select, mark } of pickers) {
      const ok = select.value === section.label;
      if (ok) right++;
      select.classList.toggle('right', ok);
      select.classList.toggle('wrong', !ok);
      mark.textContent = ok ? '✓ Right' : (select.value ? '✗ Not this one' : '✗ Not labelled yet');
    }
    const total = pickers.length;
    result.className = 'feedback ' + (right === total ? 'right' : 'wrong');
    result.textContent = right === total
      ? 'All ' + total + ' sections labelled correctly. You can read a whole game file!'
      : right + ' of ' + total + ' right. Change the ones marked ✗ and check again.';
  }

  return el('div', {},
    el('p', { class: 'step-intro' }, boss.intro),
    pickers.map(({ section, select, mark }, i) =>
      el('div', { class: 'boss-section' },
        el('p', { class: 'boss-num' }, 'Section ' + (i + 1)),
        codeBlock(section.code),
        el('div', { class: 'boss-pick' }, select, mark))),
    el('button', { class: 'btn primary', onclick: check }, 'Check my labels'),
    result,
    nextStepButton(lesson, 'boss'));
}


/* --- Step 4: Quiz ----------------------------------------------------
   Three questions. Get one wrong and you see why, then try that same
   question again. Once all three are answered correctly, the lesson
   ticks off. No score, no timer. */

function renderQuiz(lesson, lessonIndex) {
  const box = el('div');

  function startQuiz() {
    let solvedCount = 0;
    const result = el('div', { class: 'quiz-result', 'aria-live': 'polite' });

    function onSolved() {
      solvedCount++;
      if (solvedCount === lesson.quiz.length) showResult();
    }

    function showResult() {
      const nextLesson = LESSONS[lessonIndex + 1];
      progress.done[lesson.id] = true;
      saveProgress();
      result.replaceChildren(
        el('p', { class: 'score' }, '✓ All three right'),
        el('p', {}, 'Lesson complete — it’s ticked off on the home screen.'),
        el('div', { class: 'result-buttons' },
          nextLesson
            ? el('button', { class: 'btn primary', onclick: () => go(lessonHash(nextLesson)) }, 'Next lesson →')
            : el('button', { class: 'btn primary', onclick: () => go('#/') }, 'Back home — Beginner complete'),
          el('button', { class: 'btn', onclick: startQuiz }, 'Take it again'),
          el('button', { class: 'btn', onclick: () => go('#/') }, '⌂ Home')));
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    box.replaceChildren(
      isDone(lesson.id)
        ? el('p', { class: 'step-intro done-note' }, '✓ You’ve already passed this one. Retake it any time.')
        : el('p', { class: 'step-intro' }, 'Three questions. No timer. Get one wrong and you can try it again straight away — answer all three to tick this lesson off.'),
      // replaceChildren needs each item separately, hence the ... (spread)
      ...lesson.quiz.map((q, i) => multipleChoice(q, i + 1, true, onSolved)),
      result);
  }

  startQuiz();
  return box;
}


/* ---------------------------------------------------------------------
   7. INSTALL + UPDATE PROMPTS
   --------------------------------------------------------------------- */

// Android/Chrome: the browser fires "beforeinstallprompt" when the app can
// be installed. We hold on to it and show our own Install button.
let installPrompt = null;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  if (!location.hash || location.hash === '#/') renderHome();
});
window.addEventListener('appinstalled', () => { installPrompt = null; });

function installArea() {
  const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (installed) return null;
  if (installPrompt) {
    return el('button', {
      class: 'btn install-btn',
      onclick: async () => {
        installPrompt.prompt();
        await installPrompt.userChoice;
        installPrompt = null;
        renderHome();
      },
    }, '⤓ Install the app');
  }
  // No install button from the browser — show the manual way for this device.
  return el('p', { class: 'small install-tip' }, installTip());
}

// Browsers that don't offer an install button each hide it somewhere different.
function installTip() {
  const ua = navigator.userAgent;
  // Newer iPads say they're a Mac, so also check for a touch screen.
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isMacSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua);
  const isDesktopFirefox = /Firefox/.test(ua) && !/Android/.test(ua);

  if (isIOS) return 'To install: tap Share, then “Add to Home Screen”.';
  if (isMacSafari) return 'To install: choose File → “Add to Dock”.';
  if (isDesktopFirefox) return 'Firefox can’t install apps on most computers. Open this page in Chrome or Edge to install it.';
  return 'To install: look for the install icon in the address bar, or open the browser menu and choose “Install” or “Add to Home screen”.';
}

// Compare "0.1.0" with "0.2.0": returns true if the second is newer.
function isNewer(current, candidate) {
  const a = current.split('.').map(Number);
  const b = candidate.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if ((b[i] || 0) !== (a[i] || 0)) return (b[i] || 0) > (a[i] || 0);
  }
  return false;
}

// When online, ask the server which version is current. If it's newer than
// this copy, show a small banner. Never blocks anything.
async function checkForUpdate() {
  if (!navigator.onLine) return;
  try {
    const response = await fetch('version.json', { cache: 'no-store' });
    const info = await response.json();
    if (info.version && isNewer(VERSION, info.version)) showUpdateBanner(info.version);
  } catch (e) { /* offline or no version.json — fine, try next time */ }
}

function showUpdateBanner(newVersion) {
  const banner = document.getElementById('updateBanner');
  banner.replaceChildren(
    el('span', {}, 'A new version (v' + newVersion + ') is available.'),
    el('button', { class: 'btn primary', onclick: forceUpdate }, 'Update'));
  banner.hidden = false;
}

// Throw away the offline copy and reload, so the newest files download.
// Progress is in localStorage, which this doesn't touch.
async function forceUpdate() {
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.map(r => r.unregister()));
  } catch (e) { /* reload anyway */ }
  location.reload();
}


/* ---------------------------------------------------------------------
   8. START-UP
   --------------------------------------------------------------------- */

render();
checkForUpdate();

// The service worker (sw.js) keeps a copy of the app so it works offline.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* still works online */ });
}
