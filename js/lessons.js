/* =====================================================================
   LESSONS — all the teaching content lives here, and only here.
   =====================================================================

   The app code (app.js) reads this list and builds the screens from it.
   To add a lesson later (e.g. the Intermediate tier) you add another
   object to this array — you should not need to touch app.js.

   HOW A LESSON OBJECT IS LAID OUT
   -------------------------------
   {
     id:      a short unique name, used to save progress. Never change an
              id once people have progress saved against it.
     tier:    'Beginner' (later: 'Intermediate', 'Advanced').
     title:   shown on the home screen and at the top of the lesson.
     summary: one line under the title on the home screen.

     cards: [            // 1. TEACH CARDS — one idea per card
       {
         title: 'Card heading',
         body: [         // each string is one paragraph
           'Plain text. Put code in `backticks` and it shows as code.',
           'Use **double stars** for bold.',
           '- A line starting with a dash becomes a bullet point.',
         ],
         example: `optional block of code shown under the text`,
       },
     ],

     preview: {          // 2. LIVE PREVIEW — the editable playground
       code:  `the HTML that pre-fills the code box (Reset brings it back)`,
       tags:  ['p', 'h1', ...],   // the tap-to-insert buttons for this lesson
       tryThis: ['little challenges shown under the preview'],
       simulatePhone: true,       // optional: see lesson 3 / app.js
     },

     spotIt: {           // 3. SPOT IT IN YOUR OWN GAMES
       intro:   'what this snippet is',
       snippet: `the Kralnu-style HTML`,   // <-- swap in your real game code here
       questions: [ question, question ],  // same shape as quiz questions
     },

     boss: { ... },      // optional "final boss" (lesson 8 only) — see there

     quiz: [             // 4. QUIZ — 3 questions; pass them all to tick off
       {
         question: 'The question text',
         code: `optional code shown with the question`,
         options: ['first choice', 'second choice', 'third choice'],
         answer: 0,      // which option is right, counting from 0
         explain: 'Shown after answering, right or wrong.',
       },
     ],
   }

   A WRITING NOTE: the text strings below use 'single quotes', so the
   apostrophes in the prose are curly ones (’) — that way an apostrophe
   never accidentally ends the string. Code examples use `backticks`
   (JavaScript "template literals"), which can run over many lines.
   ===================================================================== */

const LESSONS = [

  /* ------------------------------------------------------------------
     LESSON 1 — Tags: the building blocks
     ------------------------------------------------------------------ */
  {
    id: 'tags',
    tier: 'Beginner',
    title: 'Tags: the building blocks',
    summary: 'See how every web page is built from little labels, and how they fit inside each other.',

    cards: [
      {
        title: 'HTML is labelling',
        body: [
          'HTML stands for HyperText Markup Language. Ignore the scary name: **markup just means labelling**.',
          'A web page is a pile of content — words, pictures, buttons. HTML puts a label on each bit so the browser knows what it is: “this is a heading”, “this is a button”, “this is a picture”.',
          'Think of it like labelling tubs in a walk-in fridge. The label doesn’t change what’s inside, it tells everyone what it is and how to treat it.',
        ],
      },
      {
        title: 'A tag is a label in angle brackets',
        body: [
          'A tag is a word inside angle brackets, like `<p>` (p for paragraph).',
          'Most tags come in pairs: an **opening tag** `<p>` and a **closing tag** `</p>`. The slash means “this is where it ends”.',
          'The content goes in between. Opening tag + content + closing tag together are called an **element**.',
        ],
        example: `<p>Chips are ready.</p>`,
      },
      {
        title: 'Nesting: tags inside tags',
        body: [
          'You can put elements inside other elements. That’s called **nesting**.',
          'The golden rule: **whatever you opened last, you close first**. Like stacking pans — the last one in is the first one out.',
          'Right: `<p>I <strong>love</strong> chips</p>` — strong opens inside p, and closes inside p.',
          'Wrong: `<p>I <strong>love</p> chips</strong>` — the p closed while strong was still open. The tags cross over.',
        ],
      },
      {
        title: 'Self-closing tags',
        body: [
          'Some tags have nothing to wrap, so they don’t need a closing tag. These are called **self-closing** (or “void”) tags.',
          '- `<br>` — a line break',
          '- `<img>` — a picture',
          '- `<input>` — a box you type into',
          '- `<meta>` — a hidden note for the browser',
          'You will sometimes see them written `<br />` with a slash at the end. That’s an older style. Both work.',
        ],
      },
      {
        title: 'Attributes: extra details',
        body: [
          'An opening tag can carry extra details called **attributes**. They sit inside the opening tag and look like `name="value"`.',
          'Here, `href` is an attribute saying where the link goes, and `id` is a name tag for the element.',
          'You’ll meet lots of attributes in the coming lessons. They always go in the opening tag, never the closing one.',
        ],
        example: `<a href="https://kralnugames.com" id="homeLink">Kralnu Games</a>`,
      },
      {
        title: 'Browsers forgive (quietly)',
        body: [
          'If you make a mistake in HTML, the browser doesn’t show an error. It guesses what you meant and carries on.',
          'That’s good news — the page still shows — and bad news, because the guess might be wrong and you won’t be told.',
          'That’s why games can “work” with messy HTML underneath. Learning to write it properly means fewer weird surprises.',
        ],
      },
    ],

    preview: {
      code: `<h1>My First Page</h1>
<p>This is a paragraph. It lives inside a p tag.</p>
<p>This word is <strong>strong</strong> and this one is <em>emphasised</em>.</p>
<p>Here comes a line break:<br>and now we are on a new line.</p>`,
      tags: ['p', 'h1', 'strong', 'em', 'br'],
      tryThis: [
        'Change the heading words and watch the preview update.',
        'Put your cursor in the last line and tap the `<strong>` button, then type a word between the tags.',
        'Delete one `</strong>` and see how much of the page turns bold. That’s the browser guessing.',
        'Break things as much as you like — Reset puts it all back.',
      ],
    },

    spotIt: {
      intro: 'The words on a How to Play screen in a Kralnu game, built only from the tags in this lesson.',
      // ↓ Swap this for a real snippet from one of your games later.
      //   Lesson 1 rule: only h1, p, strong, em and br.
      snippet: `<h1>How to Play</h1>
<p>Tap to <strong>jump</strong>.<br>Hold to jump <em>higher</em>.</p>
<p>Collect the stars.<br>Avoid the <strong>spikes</strong>!</p>`,
      questions: [
        {
          question: 'In the first paragraph, which closes first: `</strong>` or `</p>`?',
          options: ['`</strong>`', '`</p>`', 'They close at the same time'],
          answer: 0,
          explain: 'strong was opened inside the p, so it has to close before the p does. Last in, first out.',
        },
        {
          question: 'Which tag in this snippet closes itself, with no closing partner?',
          options: ['`<br>`', '`<em>`', '`<h1>`'],
          answer: 0,
          explain: '`<br>` is a line break. It has nothing to wrap, so there’s no `</br>`.',
        },
      ],
    },

    quiz: [
      {
        question: 'Which of these is correctly nested?',
        options: [
          '`<p><em>Hot</em> chips</p>`',
          '`<p><em>Hot</p> chips</em>`',
          '`<em><p>Hot</em> chips</p>`',
        ],
        answer: 0,
        explain: 'em opens inside p and closes inside p. The others close the outer tag while the inner one is still open.',
      },
      {
        question: 'What does the slash in `</p>` mean?',
        options: [
          'This is the closing tag — the paragraph ends here',
          'Divide the paragraph in two',
          'Hide this paragraph',
        ],
        answer: 0,
        explain: 'A slash after the < marks a closing tag.',
      },
      {
        question: 'Which of these tags does NOT need a closing tag?',
        options: ['`<br>`', '`<p>`', '`<h1>`'],
        answer: 0,
        explain: '`<br>` is a line break. It has nothing to wrap, so it closes itself.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 2 — The skeleton: head and body
     ------------------------------------------------------------------ */
  {
    id: 'skeleton',
    tier: 'Beginner',
    title: 'The skeleton: head and body',
    summary: 'Learn the basic shape every page shares: a hidden setup part, and the part you see.',

    cards: [
      {
        title: 'Every page has the same skeleton',
        body: [
          'Every HTML page, from a tiny test to a full game, is built on the same frame. Learn this once and you’ll recognise it everywhere.',
        ],
        example: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Game</title>
  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>`,
      },
      {
        title: '<!DOCTYPE html> — the very first line',
        body: [
          'This tells the browser: “this page is modern HTML, use today’s rules”.',
          'It isn’t really a tag, just an announcement, so it has no closing partner.',
          'Leave it out and browsers drop into **quirks mode** — they copy the odd habits of 1990s browsers, and layouts can come out slightly wrong. Always put it first.',
        ],
      },
      {
        title: '<html> — wraps everything',
        body: [
          'Everything else on the page sits inside `<html>` … `</html>`.',
          'The `lang="en"` attribute says the page is in English. Screen readers use it to pick the right voice, and browsers use it to offer translation.',
        ],
      },
      {
        title: '<head> — the prep kitchen',
        body: [
          'The head holds behind-the-scenes setup the player never sees on the page: the title, meta tags, links to the stylesheet and the install file.',
          'Like the prep kitchen — essential work happens there, but none of it is on the plate.',
          '**Nothing inside the head appears on the page itself.**',
        ],
      },
      {
        title: '<body> — the plate',
        body: [
          'The body holds everything the player actually sees and touches: headings, text, pictures, buttons, the game canvas.',
          'There is only one head and one body per page, and the head always comes first.',
        ],
      },
      {
        title: '<title> — the name on the tab',
        body: [
          'The title lives in the head. It shows in the browser tab, in bookmarks, in search results, and as the app name when someone installs or shares the page.',
          'It never shows inside the page itself — which is why your game also needs an `<h1>` if you want the name on screen.',
        ],
      },
    ],

    preview: {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Game</title>
  </head>
  <body>
    <h1>Welcome to My Game</h1>
    <p>Everything in the body shows up here.</p>
  </body>
</html>`,
      tags: ['title', 'h1', 'p', 'head', 'body'],
      tryThis: [
        'Change the words in `<title>`. Look at the little tab above the preview — that’s where the title shows, not on the page.',
        'Move the `<h1>` line up into the head and see what the browser does with it (it quietly moves it back into the body).',
        'Add another paragraph inside the body.',
      ],
    },

    spotIt: {
      intro: 'The bare skeleton of a Kralnu game file, before any of the game is added.',
      // Lesson 2 rule: only the skeleton tags, title, and lesson 1’s tags.
      snippet: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Star Hopper</title>
</head>
<body>
  <h1>Star Hopper</h1>
  <p>Tap to <strong>jump</strong>. Collect the stars.</p>
</body>
</html>`,
      questions: [
        {
          question: '“Star Hopper” appears twice. Which one shows on the page itself?',
          options: [
            'The `<h1>` in the body',
            'The `<title>` in the head',
            'Both of them',
          ],
          answer: 0,
          explain: 'Only the body shows on the page. The title in the head shows on the browser tab and as the installed app’s name.',
        },
        {
          question: 'Which line tells the browser to use modern HTML rules?',
          options: ['`<!DOCTYPE html>`', '`<html lang="en">`', '`<head>`'],
          answer: 0,
          explain: 'The doctype comes first and switches on modern rules. `lang="en"` says the page is in English.',
        },
      ],
    },

    quiz: [
      {
        question: 'Does `<title>My Game</title>` belong in the head or the body?',
        options: ['Head', 'Body', 'Either, it doesn’t matter'],
        answer: 0,
        explain: 'The title is setup information for the browser tab, so it lives in the head.',
      },
      {
        question: 'Does `<button>Play</button>` belong in the head or the body?',
        options: ['Body', 'Head', 'Either, it doesn’t matter'],
        answer: 0,
        explain: 'The player needs to see and tap it, so it goes in the body.',
      },
      {
        question: 'What does `<!DOCTYPE html>` do?',
        options: [
          'Tells the browser to use modern HTML rules',
          'Sets the title of the page',
          'Makes the page load faster',
        ],
        answer: 0,
        explain: 'Without it, browsers fall back to old “quirks mode” behaviour.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 3 — Meta tags: the invisible instructions
     ------------------------------------------------------------------ */
  {
    id: 'meta',
    tier: 'Beginner',
    title: 'Meta tags: the invisible instructions',
    summary: 'Add the hidden notes that make a page look right on a phone.',

    cards: [
      {
        title: 'Notes for the browser',
        body: [
          'Meta tags are instructions for the browser (and for search engines), not content for the player.',
          'They live in the head, they close themselves, and all their information is carried in attributes.',
          'Think of them as the notes clipped to the order ticket: the diner never sees them, but the kitchen needs them.',
        ],
      },
      {
        title: 'charset — which alphabet',
        body: [
          'Under the hood, every letter is stored as a number. The charset tells the browser which number-to-letter code book to use.',
          '`UTF-8` is the code book that covers every language, plus symbols like £ and emoji. Use it every time.',
          'Without it, a £ sign or an é can come out as rubbish like `Â£` or `Ã©`. Put this line first in the head.',
        ],
        example: `<meta charset="UTF-8">`,
      },
      {
        title: 'viewport — the phone line',
        body: [
          'Phones have a strange habit: unless told otherwise, they pretend the screen is about **980 pixels wide** (desktop size) and then shrink the whole page down to fit. Text and buttons come out tiny.',
          'The viewport tag says “use the phone’s real width and don’t zoom out”.',
          'For a mobile game, this is the most important line in the whole file.',
        ],
        example: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
      },
      {
        title: 'viewport extras in games',
        body: [
          'Games often add more to the viewport line:',
          '- `user-scalable=no` and `maximum-scale=1` — stop pinch-zoom and double-tap zoom, so frantic tapping doesn’t zoom the game.',
          '- `viewport-fit=cover` — let the game fill the whole screen, under the notch and rounded corners.',
          'Blocking zoom is fine for a game canvas. On a page people read (like this app), leave zoom on so anyone can make text bigger.',
        ],
        example: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">`,
      },
      {
        title: 'description — the shop window',
        body: [
          'The description is the short blurb that search engines show under your link, and that some apps show when the link is shared.',
          'It doesn’t change the page at all. It changes how the page looks from outside.',
        ],
        example: `<meta name="description" content="A free tap-to-jump game. Hop between stars and dodge the spikes.">`,
      },
      {
        title: 'theme-color — the browser bar',
        body: [
          'On phones, `theme-color` tints the browser bar (and the app’s title bar when installed) to match your game.',
          'A small touch that makes a web game feel like a proper app.',
        ],
        example: `<meta name="theme-color" content="#1a1a2e">`,
      },
    ],

    preview: {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Viewport test</title>
  </head>
  <body>
    <h1>Can you read me?</h1>
    <p>This text should be a comfortable size on a phone.</p>
    <button>A tappable button</button>
  </body>
</html>`,
      tags: ['meta', 'title', 'h1', 'p', 'button'],
      // simulatePhone: the preview copies what a real phone does. If the code
      // has no viewport line, the preview draws the page 980px wide and shrinks
      // it to fit, exactly like a phone browser would. (See app.js.)
      simulatePhone: true,
      tryThis: [
        'Delete the whole viewport line (the second meta tag). Watch the page shrink — that’s what a phone does without it.',
        'Tap Reset to bring it back.',
        'Meta tags are invisible, so the charset line won’t change the preview. That’s normal — it works behind the scenes.',
      ],
    },

    spotIt: {
      intro: 'The head of a typical Kralnu game.',
      snippet: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <meta name="theme-color" content="#1a1a2e">
  <meta name="description" content="Star Hopper — a free tap-to-jump game by Kralnu Games.">
  <title>Star Hopper</title>
</head>`,
      questions: [
        {
          question: 'Which part stops the player accidentally zooming the game with frantic taps?',
          options: [
            '`user-scalable=no` in the viewport line',
            '`charset="UTF-8"`',
            '`theme-color`',
          ],
          answer: 0,
          explain: 'user-scalable=no (with maximum-scale=1) switches off pinch and double-tap zoom.',
        },
        {
          question: 'Where would the words “a free tap-to-jump game by Kralnu Games” show up?',
          options: [
            'Under the link in search results',
            'At the top of the game screen',
            'On the Play button',
          ],
          answer: 0,
          explain: 'That’s the description meta tag — it’s for search engines and link previews.',
        },
      ],
    },

    quiz: [
      {
        question: 'What goes wrong on a phone if the viewport tag is missing?',
        options: [
          'The page is drawn desktop-wide and shrunk, so text and buttons are tiny',
          'The page refuses to load',
          'All the colours turn black and white',
        ],
        answer: 0,
        explain: 'Phones assume a ~980px-wide desktop page and zoom out to fit it. The viewport tag stops that.',
      },
      {
        question: 'Where do meta tags go?',
        options: ['In the head', 'At the bottom of the body', 'Inside the title'],
        answer: 0,
        explain: 'They’re setup instructions, so they belong in the head.',
      },
      {
        question: 'A game’s high-score screen shows `Â£5` instead of `£5`. Which line is probably missing?',
        options: [
          '`<meta charset="UTF-8">`',
          '`<meta name="viewport" …>`',
          '`<meta name="description" …>`',
        ],
        answer: 0,
        explain: 'Garbled symbols mean the browser used the wrong code book for letters. charset UTF-8 fixes it.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 4 — Text: headings, paragraphs, links
     ------------------------------------------------------------------ */
  {
    id: 'text',
    tier: 'Beginner',
    title: 'Text: headings, paragraphs, links',
    summary: 'Put titles, words and links on a page, and make words stand out.',

    cards: [
      {
        title: 'Headings: h1 to h6',
        body: [
          'There are six heading levels, `<h1>` (most important) down to `<h6>` (least).',
          'Like a menu: the restaurant name is the h1, “Starters” and “Mains” are h2s, and a sub-section inside Mains would be an h3.',
          'Usually there’s one h1 per page — the main title.',
          'Pick the level by **importance, not size**. If an h2 looks too big, the fix is styling (CSS), not switching to h4.',
        ],
      },
      {
        title: 'Paragraphs and the space surprise',
        body: [
          '`<p>` wraps a paragraph of text. Each paragraph starts on a new line with a gap above it.',
          'Surprise: the browser **ignores extra spaces and Enter presses** in your code. Ten spaces become one. Three blank lines become one space.',
          'So to start a new paragraph, you use a new `<p>` — pressing Enter in the code does nothing on screen.',
        ],
      },
      {
        title: '<br> — a line break',
        body: [
          '`<br>` forces a new line inside a paragraph, without starting a new paragraph. It closes itself.',
          'Good for addresses, poems, or the lines of a credits screen. Don’t stack them up to make space — spacing is CSS’s job.',
        ],
        example: `<p>Kralnu Games<br>hello@kralnugames.com</p>`,
      },
      {
        title: '<strong> and <em>',
        body: [
          '`<strong>` means **important** — browsers show it bold.',
          '`<em>` means *emphasis*, the word you’d stress out loud — browsers show it in italics.',
          'They carry meaning, not just looks: screen readers can change their voice for them. (`<b>` and `<i>` also exist and only change the look.)',
        ],
      },
      {
        title: 'Links: <a href>',
        body: [
          '`<a>` makes a link. The a stands for **anchor**.',
          '`href` is the address it goes to (it stands for “hypertext reference”). The words between the tags are what the player taps.',
          'Without an href, an `<a>` isn’t a working link — just text.',
        ],
        example: `<a href="https://kralnugames.com">Kralnu Games</a>`,
      },
      {
        title: 'Link extras',
        body: [
          '- `target="_blank"` opens the link in a new tab, so the player doesn’t lose their game. Pair it with `rel="noopener"` for safety.',
          '- `href="mailto:hello@kralnugames.com"` opens the email app instead of a web page.',
          '- `href="help.html"` (no https://) is a **relative link**: a file sitting next to this one.',
        ],
        example: `<a href="https://ko-fi.com/kralnu90" target="_blank" rel="noopener">Support on Ko-fi</a>`,
      },
    ],

    preview: {
      code: `<h1>Star Hopper</h1>
<h2>How to play</h2>
<p>Tap to <strong>jump</strong>. Hold to jump <em>higher</em>.</p>
<p>Made by
   Kralnu Games.       These spaces get squashed.</p>
<p><a href="https://kralnugames.com">Visit kralnugames.com</a></p>`,
      tags: ['h1', 'h2', 'p', 'a', 'strong', 'em', 'br'],
      tryThis: [
        'Change the h2 to an h3 (change both the opening and closing tags).',
        'Add a `<br>` somewhere inside a paragraph.',
        'Tap the `<a>` button and fill in an href to make your own link.',
        'Links in the preview open in a new tab, so you won’t lose this lesson.',
      ],
    },

    spotIt: {
      intro: 'The words on a How to Play screen in Kralnu style.',
      // Lesson 4 rule: headings, paragraphs, br, strong, em and links only.
      snippet: `<h2>How to Play</h2>
<p>Tap to <strong>jump</strong>. Hold to jump <em>higher</em>.</p>
<p>Collect stars.<br>Avoid the spikes.</p>
<p>Made by <a href="https://kralnugames.com" target="_blank" rel="noopener">Kralnu Games</a></p>`,
      questions: [
        {
          question: 'What happens when the player taps “Kralnu Games”?',
          options: [
            'kralnugames.com opens in a new tab, and the game stays open',
            'The game restarts',
            'Nothing — it’s just bold text',
          ],
          answer: 0,
          explain: 'It’s an `<a>` with an href, and `target="_blank"` sends it to a new tab.',
        },
        {
          question: 'Why are “Collect stars.” and “Avoid the spikes.” on separate lines?',
          options: [
            'The `<br>` between them forces a line break',
            'Because there are two sentences',
            'The h2 above them',
          ],
          answer: 0,
          explain: 'Without the `<br>` they would sit on the same line — the browser doesn’t break lines by itself.',
        },
      ],
    },

    quiz: [
      {
        question: 'Which of these is a working link to kralnugames.com?',
        options: [
          '`<a href="https://kralnugames.com">Kralnu Games</a>`',
          '`<a>https://kralnugames.com</a>`',
          '`<a src="https://kralnugames.com">Kralnu Games</a>`',
        ],
        answer: 0,
        explain: 'A link needs `href` for the address. `src` is for pictures, and an `<a>` with no href goes nowhere.',
      },
      {
        question: 'In your code you press Enter three times between two words, inside one `<p>`. What shows on screen?',
        options: [
          'The two words on the same line with one space between',
          'Three blank lines between the words',
          'An error message',
        ],
        answer: 0,
        explain: 'The browser squashes all spaces and line breaks in the code down to a single space.',
      },
      {
        question: 'Which tag should hold the game’s main title on its start screen?',
        options: ['`<h1>`', '`<h6>`', '`<title>`'],
        answer: 0,
        explain: 'h1 is the most important heading on the page. `<title>` only shows on the tab.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 5 — Images and media
     ------------------------------------------------------------------ */
  {
    id: 'media',
    tier: 'Beginner',
    title: 'Images and media',
    summary: 'Add pictures, sound and video, and describe pictures for people who can’t see them.',

    cards: [
      {
        title: '<img> — a picture',
        body: [
          '`<img>` puts a picture on the page. It closes itself — there’s nothing to wrap.',
          '`src` (short for source) is the picture file. A path like `img/star.svg` means “the file star.svg inside the img folder, next to this page”.',
        ],
        example: `<img src="img/star.svg" alt="A gold star">`,
      },
      {
        title: 'alt — words for when the picture can’t be seen',
        body: [
          '`alt` is the alternative text: a short description of the picture.',
          '- Screen readers read it out to blind and partially sighted players.',
          '- It shows in place of the picture if the file fails to load.',
          '- Search engines use it to understand the image.',
          'Describe what matters: `alt="Red dragon boss"` beats `alt="image"`.',
        ],
      },
      {
        title: 'Decoration gets an empty alt',
        body: [
          'If a picture is pure decoration — a background swirl, a divider — give it an **empty** alt: `alt=""`.',
          'That tells screen readers “skip this one”. Leaving alt out completely is different: some screen readers then read out the file name, like “swirl-final-v2 dot png”.',
        ],
        example: `<img src="img/swirl.png" alt="">`,
      },
      {
        title: 'width and height',
        body: [
          'Adding `width` and `height` (in pixels) lets the browser save the right-sized space before the picture has loaded.',
          'Without them, the page jumps about as each picture arrives — buttons shift just as the player goes to tap them.',
        ],
        example: `<img src="img/logo.png" alt="Kralnu Games logo" width="256" height="256">`,
      },
      {
        title: '<audio> — sound',
        body: [
          '`<audio src="theme.mp3" controls></audio>` shows a little play bar.',
          'Without `controls` it’s invisible — that’s how games use it, starting and stopping it from code.',
          '`loop` repeats it forever (background music).',
          'Browsers **block sound until the player has tapped something**. That’s why so many games open with “Tap to start”.',
        ],
      },
      {
        title: '<video> — moving pictures',
        body: [
          '`<video src="trailer.mp4" controls></video>` works the same way as audio, with a picture.',
          '- `muted` — start silent (browsers only allow autoplay when muted).',
          '- `playsinline` — stops iPhones jumping to full screen.',
          '- `poster="cover.png"` — a picture to show before it plays.',
        ],
      },
    ],

    preview: {
      code: `<h2>Pictures</h2>
<img src="img/star.svg" alt="A gold star" width="96" height="96">
<img src="img/missing.png" alt="The hero, waving">
<p>The second picture file doesn’t exist, so its alt text shows instead.</p>

<h2>Sound</h2>
<audio src="audio/ding.wav" controls></audio>`,
      tags: ['img', 'audio', 'video', 'p', 'h2'],
      tryThis: [
        'Change the star’s width and height to 200.',
        'Remove the `controls` attribute from the audio. The player disappears — the sound is still there, just invisible.',
        'Tap the `<img>` button and type `img/star.svg` between the quotes it puts in.',
      ],
    },

    spotIt: {
      intro: 'A splash screen and background music, Kralnu style.',
      // Lesson 5 rule: pictures and sound, plus earlier lessons’ tags.
      snippet: `<img src="img/kralnu-logo.png" alt="Kralnu Games logo" width="256" height="256">
<p>Tap to start</p>
<audio src="audio/theme.mp3" loop></audio>`,
      questions: [
        {
          question: 'Why does the player never see a play bar for the music?',
          options: [
            'There’s no `controls` attribute — the game starts it from code',
            'The file is missing',
            'Audio is always invisible',
          ],
          answer: 0,
          explain: 'Without controls, audio is invisible. The game’s code plays it.',
        },
        {
          question: 'Why does the splash screen say “Tap to start”?',
          options: [
            'Browsers block sound until the player taps something',
            'To make the logo load',
            'Because the image has no alt text',
          ],
          answer: 0,
          explain: 'That first tap unlocks sound so the music can start.',
        },
      ],
    },

    quiz: [
      {
        question: 'What’s wrong with this image tag?',
        code: `<img src="img/dragon.png">`,
        options: [
          'It has no alt text',
          'It needs a closing `</img>` tag',
          'It should say `href` instead of `src`',
        ],
        answer: 0,
        explain: 'img closes itself and src is right — but without alt, screen readers and failed loads get nothing useful.',
      },
      {
        question: 'A purely decorative swirl in the background. Best alt text?',
        options: ['`alt=""`', 'Leave alt out completely', '`alt="image"`'],
        answer: 0,
        explain: 'An empty alt tells screen readers to skip it. Missing alt may make them read the file name.',
      },
      {
        question: 'You want a visible play bar on an `<audio>` element. Which attribute?',
        options: ['`controls`', '`loop`', '`muted`'],
        answer: 0,
        explain: 'controls shows the play/pause bar.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 6 — Lists and tables
     ------------------------------------------------------------------ */
  {
    id: 'lists-tables',
    tier: 'Beginner',
    title: 'Lists and tables',
    summary: 'Make lists and tables — leaderboards, menus, that sort of thing.',

    cards: [
      {
        title: 'Two kinds of list',
        body: [
          '`<ul>` is an **unordered** list — bullet points, the order doesn’t matter. Like an ingredients list.',
          '`<ol>` is an **ordered** list — numbered, the order matters. Like the method steps.',
          'Each item in either kind goes in an `<li>` (list item).',
        ],
        example: `<ol>
  <li>Preheat the oven</li>
  <li>Chop the onions</li>
</ol>`,
      },
      {
        title: 'Lists inside lists',
        body: [
          'An `<li>` can contain a whole other list — that’s how you get sub-points.',
          'Lists are also used for menus and button groups, with the bullets hidden by CSS. If you find a `<ul>` in a game’s menu, that’s why.',
        ],
      },
      {
        title: 'Tables: a grid of data',
        body: [
          'A table is built **row by row**, not column by column.',
          '- `<table>` wraps the whole thing',
          '- `<tr>` is one table row',
          '- `<td>` is one cell (table data) inside a row',
          '- `<th>` is a header cell — bold and centred by default',
        ],
        example: `<table>
  <tr><th>Name</th><th>Score</th></tr>
  <tr><td>KRS</td><td>9450</td></tr>
</table>`,
      },
      {
        title: 'thead, tbody and caption',
        body: [
          '`<thead>` wraps the header row(s); `<tbody>` wraps the data rows. They don’t change the look much, but they help screen readers and styling.',
          '`<caption>` gives the table a title, right after the opening `<table>`.',
        ],
      },
      {
        title: 'Tables are for data, not layout',
        body: [
          'Old websites used invisible tables to arrange the whole page into columns. Don’t — it’s confusing for screen readers and hard to make work on phones.',
          'Use tables for things that really are a grid: leaderboards, stats, shop prices. For layout, use divs (lesson 8) and CSS.',
        ],
      },
    ],

    preview: {
      code: `<h2>Power-ups</h2>
<ul>
  <li>Shield</li>
  <li>Double jump</li>
  <li>Magnet</li>
</ul>

<h2>Top scores</h2>
<table>
  <tr><th>Rank</th><th>Name</th><th>Score</th></tr>
  <tr><td>1</td><td>KRS</td><td>9450</td></tr>
  <tr><td>2</td><td>ACE</td><td>8120</td></tr>
</table>`,
      tags: ['ul', 'ol', 'li', 'table', 'tr', 'th', 'td'],
      tryThis: [
        'Change `<ul>` to `<ol>` (both the opening and closing tag) and watch bullets turn into numbers.',
        'Add a third player to the table: a new `<tr>` with three `<td>` cells.',
        'Add an `<li>` for a new power-up.',
      ],
    },

    spotIt: {
      intro: 'A leaderboard from a Kralnu game.',
      // Lesson 6 rule: lists and tables, plus earlier lessons’ tags.
      snippet: `<table>
  <caption>Top Scores</caption>
  <thead>
    <tr><th>Rank</th><th>Name</th><th>Score</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>KRS</td><td>9,450</td></tr>
    <tr><td>2</td><td>ACE</td><td>8,120</td></tr>
  </tbody>
</table>`,
      questions: [
        {
          question: 'How many players are on this leaderboard?',
          options: ['2', '3', '1'],
          answer: 0,
          explain: 'There are three `<tr>` rows, but the first one is the header row inside `<thead>`. Two rows of players.',
        },
        {
          question: 'What will the player see as the table’s title?',
          options: ['Top Scores', 'Rank', 'KRS'],
          answer: 0,
          explain: 'The `<caption>` text sits above the table as its title. “Rank” is just the first header cell.',
        },
      ],
    },

    quiz: [
      {
        question: 'A top-10 leaderboard where 1st place matters: ordered or unordered list?',
        options: ['Ordered — `<ol>`', 'Unordered — `<ul>`', 'Neither, use `<br>`'],
        answer: 0,
        explain: 'Rank order matters, so it’s ordered. (A table also works if you have several columns.)',
      },
      {
        question: 'A list of power-ups where the order doesn’t matter?',
        options: ['Unordered — `<ul>`', 'Ordered — `<ol>`', 'A `<table>`'],
        answer: 0,
        explain: 'No ranking, so bullet points.',
      },
      {
        question: 'What goes directly inside a `<tr>`?',
        options: ['`<td>` or `<th>` cells', '`<li>` items', 'Another `<table>`'],
        answer: 0,
        explain: 'A row is made of cells: td for data, th for headers.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 7 — Buttons, inputs and forms
     ------------------------------------------------------------------ */
  {
    id: 'forms',
    tier: 'Beginner',
    title: 'Buttons, inputs and forms',
    summary: 'Make the buttons, sliders and boxes that players tap and type into.',

    cards: [
      {
        title: '<button> — something to tap',
        body: [
          '`<button>Play</button>` makes a tappable button. The words go between the tags.',
          'On its own, a button does nothing when tapped. In a game, the JavaScript finds the button (usually by its id) and says what to do on a tap. HTML makes it exist; code makes it work.',
        ],
        example: `<button id="playBtn">Play</button>`,
      },
      {
        title: '<input> — one tag, many jobs',
        body: [
          '`<input>` closes itself. Its `type` attribute decides what it is:',
          '- `type="text"` — a box to type words',
          '- `type="number"` — numbers only (phones show a number pad)',
          '- `type="range"` — a slider',
          '- `type="checkbox"` — a tick box, on or off',
          '- `type="email"` / `type="password"` — email keyboard / hidden letters',
          '- `type="color"` — a colour picker',
        ],
      },
      {
        title: '<label> — name tag for an input',
        body: [
          'A label says what an input is for. Link them up by giving the input an `id` and the label a matching `for`.',
          'Bonus: tapping the label works like tapping the input — a much bigger target on a phone. Screen readers read the label out too.',
          'You can also wrap the input inside the label, and skip for/id.',
        ],
        example: `<label for="playerName">Your name</label>
<input type="text" id="playerName">

<label><input type="checkbox"> Vibration</label>`,
      },
      {
        title: '<select> — a dropdown',
        body: [
          '`<select>` makes a dropdown, with each choice in an `<option>`.',
          'The `value` attribute is what the code reads; the words between the tags are what the player sees. `selected` picks the starting choice.',
        ],
        example: `<select id="difficulty">
  <option value="easy">Easy</option>
  <option value="normal" selected>Normal</option>
  <option value="hard">Hard</option>
</select>`,
      },
      {
        title: '<form> — a bundle of inputs',
        body: [
          'A `<form>` groups inputs so they can be sent off (to a server) in one go when submitted.',
          'Most games don’t use forms at all — just inputs and buttons that code reads directly.',
          'Watch out: a button inside a form **submits the form** when tapped, which reloads the page. Add `type="button"` to stop that. It’s a classic bug.',
        ],
      },
      {
        title: 'Handy input attributes',
        body: [
          '- `value="70"` — the starting value',
          '- `min`, `max`, `step` — limits for numbers and sliders',
          '- `maxlength="3"` — at most 3 characters (arcade initials!)',
          '- `placeholder="Name"` — grey hint text. It vanishes as you type, so it’s not a replacement for a label.',
          '- `checked` — a checkbox that starts ticked',
          '- `required` — the form can’t be sent while it’s empty',
        ],
      },
    ],

    preview: {
      code: `<h2>Settings</h2>

<label for="vol">Music volume</label>
<input type="range" id="vol" min="0" max="100" value="70">

<p><label><input type="checkbox" checked> Vibration</label></p>

<label for="diff">Difficulty</label>
<select id="diff">
  <option>Easy</option>
  <option selected>Normal</option>
  <option>Hard</option>
</select>

<p><label for="initials">Initials</label>
<input type="text" id="initials" maxlength="3" placeholder="AAA"></p>

<button>Save</button>`,
      tags: ['button', 'input', 'label', 'select', 'option'],
      tryThis: [
        'Change the slider’s `value` to 20 and watch it move.',
        'Change `type="range"` to `type="number"`.',
        'Tap the words “Vibration” — the tick box toggles, because the label is linked to it.',
        'Try typing four letters into Initials. The 4th won’t go in.',
      ],
    },

    spotIt: {
      intro: 'A settings screen from a Kralnu game.',
      // Lesson 7 rule: buttons, inputs, labels and dropdowns, plus earlier lessons’ tags.
      snippet: `<h2>Settings</h2>
<label for="musicVol">Music</label>
<input type="range" id="musicVol" min="0" max="100" value="70">
<label for="sfxVol">Sound effects</label>
<input type="range" id="sfxVol" min="0" max="100" value="80">
<label><input type="checkbox" checked> Vibration</label>
<button id="resetSave">Reset save data</button>
<button id="settingsBack">Back</button>`,
      questions: [
        {
          question: 'Where does the music slider start?',
          options: ['70', '0', '100'],
          answer: 0,
          explain: '`value="70"` sets the starting point. min and max are just the ends of the slider.',
        },
        {
          question: 'What connects the word “Music” to its slider?',
          options: [
            '`for="musicVol"` matches the slider’s `id="musicVol"`',
            'They are next to each other',
            'The `<h2>` above them',
          ],
          answer: 0,
          explain: 'A label’s `for` must match the input’s `id`. Being next to each other isn’t enough.',
        },
      ],
    },

    quiz: [
      {
        question: 'Match the input to the job: a volume slider.',
        options: ['`type="range"`', '`type="text"`', '`type="checkbox"`'],
        answer: 0,
        explain: 'range gives you a slider.',
      },
      {
        question: 'Match the input to the job: switching vibration on or off.',
        options: ['`type="checkbox"`', '`type="range"`', '`type="number"`'],
        answer: 0,
        explain: 'On/off is exactly what a checkbox is for.',
      },
      {
        question: 'Match the input to the job: typing 3-letter initials for the high-score table.',
        options: [
          '`<input type="text" maxlength="3">`',
          '`<input type="number">`',
          '`<input type="range" max="3">`',
        ],
        answer: 0,
        explain: 'Letters need a text box, and maxlength="3" stops at three.',
      },
    ],
  },

  /* ------------------------------------------------------------------
     LESSON 8 — Divs, classes and IDs: how screens are built
     ------------------------------------------------------------------ */
  {
    id: 'structure',
    tier: 'Beginner',
    title: 'Divs, classes and IDs: how screens are built',
    summary: 'Group a page into screens and name the parts, then read a whole game file.',

    cards: [
      {
        title: '<div> — a plain box',
        body: [
          '`<div>` (short for division) is a box with no special meaning. You use it to group things together, like putting everything for one dish on one tray.',
          'A div starts on a new line and stretches the full width. Inside, you can put anything — including more divs.',
        ],
      },
      {
        title: '<span> — a plain wrapper for words',
        body: [
          '`<span>` is the in-line version: it wraps a few words **inside** a line without breaking it.',
          'Games use it for bits of text that change, like the score.',
        ],
        example: `<p>Score: <span id="score">0</span></p>`,
      },
      {
        title: 'id — a unique name',
        body: [
          'An `id` names one single element. **Each id may only be used once per page** — like a table number.',
          'The game’s code uses ids to grab exact elements: “find `playBtn`, and when it’s tapped, start the game”.',
        ],
        example: `<button id="playBtn">Play</button>`,
      },
      {
        title: 'class — a group label',
        body: [
          'A `class` is a label that many elements can share, like an allergen sticker you put on several dishes.',
          'One element can have several classes, separated by spaces: `class="btn primary"`.',
          'CSS uses classes to style whole groups at once — every `btn` gets the same look. Code uses them too, e.g. adding a `hidden` class to hide a screen.',
        ],
        example: `<button class="btn primary" id="playBtn">Play</button>
<button class="btn" id="settingsBtn">Settings</button>`,
      },
      {
        title: 'Semantic tags: divs with meaning',
        body: [
          'These work just like a div, but their names say what the part is for. Browsers and screen readers understand them.',
          '- `<header>` — the top bit: logo, title',
          '- `<main>` — the main content (one per page)',
          '- `<section>` — a themed chunk, usually with a heading',
          '- `<nav>` — a group of navigation links',
          '- `<footer>` — the bottom bit: credits, version, links',
          '“Semantic” just means “carries meaning”.',
        ],
      },
      {
        title: 'How a game’s screens are built',
        body: [
          'Most Kralnu-style games put every screen in the one HTML file, each in its own div or section with an id. The code shows one and hides the rest by adding or removing a class like `hidden`.',
          'So when you open a game’s index.html, look for the big boxes with ids — each is a screen.',
        ],
        example: `<body>
  <div id="menu" class="screen">…</div>
  <div id="settings" class="screen hidden">…</div>
  <div id="game" class="screen hidden">…</div>
</body>`,
      },
    ],

    preview: {
      code: `<header>
  <h1>Star Hopper</h1>
</header>

<main>
  <section id="menu">
    <button class="btn" id="playBtn">Play</button>
    <button class="btn" id="settingsBtn">Settings</button>
  </section>
  <p>Best score: <span id="best">9450</span></p>
</main>

<footer>
  <p>v1.2.1 · Kralnu Games</p>
</footer>`,
      tags: ['div', 'span', 'section', 'header', 'main', 'footer', 'button'],
      tryThis: [
        'Change `<section>` and `</section>` to `<div>` and `</div>`. The preview looks the same — semantic tags change meaning, not looks.',
        'Wrap the word “Star” in a `<span>`. Nothing visible changes: span is invisible until CSS or code uses it.',
        'Add a third button with its own id.',
      ],
    },

    spotIt: {
      intro: 'A game over screen from a Kralnu game.',
      snippet: `<div class="screen hidden" id="gameOver">
  <h2>Game Over</h2>
  <p>Score: <span id="finalScore">0</span></p>
  <button class="btn primary" id="retryBtn">Try again</button>
  <button class="btn" id="menuBtn">Main menu</button>
</div>`,
      questions: [
        {
          question: 'Why is the score wrapped in `<span id="finalScore">`?',
          options: [
            'So the code can find it and swap the 0 for the real score',
            'To make the number bold',
            'So it starts on a new line',
          ],
          answer: 0,
          explain: 'The id lets code find that exact bit of text; the span wraps just the number without breaking the line.',
        },
        {
          question: 'This screen is invisible when the game starts. Which part most likely does that?',
          options: ['The `hidden` class', 'The `<h2>`', 'The id `gameOver`'],
          answer: 0,
          explain: 'CSS hides anything with the hidden class. When you lose, the code removes it and the screen appears.',
        },
      ],
    },

    /* FINAL BOSS — a full example game index.html, split into sections.
       For each section the player picks a label from the list. Every
       section's `label` must appear exactly once in `labels`. Swap in your
       own game's file later by changing the `code` of each section. */
    boss: {
      intro: 'A complete game index.html, top to bottom, cut into sections. Read each one and pick the label that says what it’s for.',
      sections: [
        {
          code: `<!DOCTYPE html>
<html lang="en">`,
          label: 'Doctype and the html wrapper',
        },
        {
          code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <meta name="theme-color" content="#1a1a2e">`,
          label: 'Meta tags: alphabet, phone width, bar colour',
        },
        {
          code: `  <title>Star Hopper</title>
  <link rel="manifest" href="manifest.json">
  <link rel="icon" href="icon-192.png">
  <link rel="stylesheet" href="style.css">
</head>`,
          label: 'Tab title, install file, icon and stylesheet',
        },
        {
          code: `<body>
<div id="splash" class="screen">
  <img src="img/kralnu-logo.png" alt="Kralnu Games logo" width="256" height="256">
  <p>Tap to start</p>
</div>`,
          label: 'Splash screen shown at startup',
        },
        {
          code: `<div id="menu" class="screen hidden">
  <header><h1>Star Hopper</h1></header>
  <button class="btn primary" id="playBtn">Play</button>
  <button class="btn" id="settingsBtn">Settings</button>
  <button class="btn" id="moreBtn">More</button>
  <p class="version">v1.2.1</p>
</div>`,
          label: 'Main menu',
        },
        {
          code: `<main id="game" class="screen hidden">
  <canvas id="board"></canvas>
  <p class="hud">Score: <span id="score">0</span></p>
  <button id="pauseBtn">Pause</button>
</main>`,
          label: 'The game itself: canvas and score',
        },
        {
          code: `<section id="settings" class="screen hidden">
  <h2>Settings</h2>
  <label for="musicVol">Music</label>
  <input type="range" id="musicVol" min="0" max="100" value="70">
  <label><input type="checkbox" id="vibrate" checked> Vibration</label>
  <button class="btn" id="settingsBack">Back</button>
</section>`,
          label: 'Settings screen',
        },
        {
          code: `<section id="scores" class="screen hidden">
  <table>
    <caption>Top Scores</caption>
    <tr><th>Rank</th><th>Name</th><th>Score</th></tr>
    <tr><td>1</td><td>KRS</td><td>9,450</td></tr>
  </table>
</section>`,
          label: 'Leaderboard',
        },
        {
          code: `<footer id="credits">
  <p>Ideas, design and testing by Kris.<br>Built with Claude, an AI by Anthropic.</p>
  <p><a href="https://kralnugames.com" target="_blank" rel="noopener">kralnugames.com</a></p>
</footer>`,
          label: 'Credits and website link',
        },
        {
          code: `<audio id="music" src="audio/theme.mp3" loop></audio>
<script src="game.js"></script>
</body>
</html>`,
          label: 'Music, then the game’s code loads, then the file ends',
        },
      ],
    },

    quiz: [
      {
        question: 'Every menu button should share the same look. Class or id?',
        options: ['class', 'id', 'Neither — use `<span>`'],
        answer: 0,
        explain: 'Classes are shared group labels. An id is for one element only.',
      },
      {
        question: 'Which of these may appear only once on a page?',
        options: ['`id="playBtn"`', '`class="btn"`', '`<div>`'],
        answer: 0,
        explain: 'Each id value must be unique. Classes and divs can repeat as often as you like.',
      },
      {
        question: 'Which tag best fits the credits strip at the very bottom of a game?',
        options: ['`<footer>`', '`<header>`', '`<span>`'],
        answer: 0,
        explain: 'footer is the semantic tag for the bottom bit: credits, version, links.',
      },
    ],
  },
];

/* The Beginner exit test, shown on the home screen. */
const EXIT_TEST = 'Open any Kralnu game’s index.html and explain, out loud, what every section is for.';
