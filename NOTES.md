# Notes for whoever works on this next

SpIllt Beats is a music and art crew, online since 2004. This is its new site, for spilltbeats.com.
Write the name "SpIllt Beats", with a capital I. The brief for the look, in the owner's words: the old site is
"just for inspo, its very dated, but some throwback would be cool", then "colors, logos, reimagined".

## How it runs
Plain HTML, CSS and a little JavaScript, with no build step. GitHub Pages serves `main`, so a merge is live.
The custom domain is set on this repository only. Leave it blank in the project repositories: each one then appears
at spilltbeats.com/its-name (dubwise-fm is the manual and browser version, dubwise-schoolhouse the lessons).

## Where the parts came from
- Tan `#be8c5c` and blue `#36699e`: the 2004 site. Navy `#14285f` and red `#cc3300`: the 2007 one.
- Menu down the left with a black rule beside it, and "Noisy people" for the artists: the 2004-2005 site.
- Mission statement, the "far out man" question and its answers: the 2005 About page, with small spelling fixes.
- The "by 2009!" line: the 2007 news. The button in the footer copies the 88 x 31 buttons of the time.
- `media/mark.svg`: traced from the owner's brush drawing (dubwise-fm, `tools/logo/spillt-mark-drawing.jpeg`).
  The mark's paths are also inside `index.html`, so that they can be recoloured. Change both together.
- `media/selector.jpg`: the owner's Dubwise FM screen saver art, made with an image generator (dubwise-fm, `CREDITS.md`).
- `media/dubwise-screen.png` and `dubwise-eight-bars.mp3`: from the Dubwise simulator, v0.11.0-beta.
- The echo chord in `echo.js` is made in code, not sampled.
- Fonts: Bowlby One and Albert Sans, both SIL Open Font License 1.1.
- The old site's photos were template stock. Don't use them.

## Hidden until they are ready
The track list, the row of Primordial sleeves, the empty Art frame and the Noisy people section were on the page as
placeholders. Their markup is in commit c448aed, and their styles are still in `style.css`.

## Open questions for the owner
1. Music: which old albums go up first? The owner wants to publish some in "beta/primordial" form: that is the
   Primordial shelf, with a Beta stamp on each sleeve. Titles, years, covers, track lists and audio are still to come.
   Spotify, SoundCloud and YouTube accounts are planned but don't exist yet (2026-12-24): link them once they do.
2. Art: which pieces, and what to say about each?
3. Noisy people: the six names are from a 2007 page. Who stays, who is new, and is each one happy to be listed?
4. Contact: how should people get in touch? Nothing personal goes on the page without the owner's yes.
5. Dubwise FM: link to the lessons once they are online.

## Checked
Layout from 320 to 1920 pixels wide in Chromium, and the echo's animation. Not checked: a real phone, Safari or
Firefox, and how the echo sounds.
