# Prabhas Maringanti, design portfolio

Almost everything you will want to change is in one file: **[content.js](content.js)**.
It is numbered in the same order as the page.

There is nothing to install or build. Double-click `index.html` to see the site. After a change, save the file and refresh the page.

**See it live:** https://prabhasmaringanti-20.github.io/Design-portfolio/

## Where to change what

| I want to change | Open | Look for |
|---|---|---|
| Email, WhatsApp, Instagram, Behance | `content.js` | 1 YOUR DETAILS |
| The links at the top | `content.js` | 2 MENU |
| "Meet your designer, developer..." | `content.js` | 3 OPENING, `roles` |
| The pictures behind the opening words | `content.js` | 3 OPENING, `wall` |
| The websites in the frame | `content.js` | 4 WEBSITES |
| The seven playable brands (words, order) | `content.js` | 5 BRANDS |
| Photos of signs, cups, packs, bags | `content.js` | 6 REAL LIFE PHOTOS |
| Logos and packaging | `content.js` | 7 GRAPHICS |
| **Posters** | `content.js` | 8 POSTERS |
| The "type your name" poster maker | `content.js` | 9 POSTER MAKER |
| **Illustrations** | `content.js` | 10 ILLUSTRATIONS |
| **Animation videos** | `content.js` | 11 FILMS |
| The big quote list and its colours | `content.js` | 12 QUOTE |
| How a project runs | `content.js` | 13 STEPS |
| Client reviews | `content.js` | 14 REVIEWS |
| About you | `content.js` | 15 ABOUT |
| The contact form | `content.js` | 16 CONTACT |
| The bottom line and credits | `content.js` | 17 FOOTER |
| Colours and fonts, dark and bright | `css/site.css` | the top of the file |
| How the big words move, and how fast | `css/words.css` | one block for each movement |
| Browser tab name and Google text | `index.html` | CHANGE HERE |
| The EventRadar case study | `eventradar.html` | the text is in the page |
| The Wardrobe Mirror case study | `wardrobe-mirror.html` | the text is in the page |

## Change a poster

1. Save your poster as JPG, PNG or WebP, 1200 x 1500 pixels.
2. Put it in `img/posters`, for example `img/posters/diwali.jpg`. Use small letters and hyphens, no spaces.
3. In `content.js`, find **8 POSTERS** and change one line:

   ```js
   { src: 'img/posters/diwali.jpg', title: 'Diwali night', note: 'Client work, 2026' },
   ```

To add one, copy a line and change the copy. To remove one, delete its line.
Graphics, illustrations and real life photos work the same way.

## Change an animation video

1. Export it as MP4, tall (1080 x 1920), under 10 MB.
2. Put it in the `video` folder, for example `video/my-reel.mp4`.
3. In `content.js`, find **11 FILMS** and change one line:

   ```js
   { src: 'video/my-reel.mp4', cover: 'video/my-reel.webp', title: 'My reel', note: 'Client work, 2026' },
   ```

`cover` is the still picture shown before the video plays. You can leave it as `''`.

Quickest way: name your new video `film1.mp4` and replace the old file. Replace `film1.webp` too, or the old cover shows first.
The films also appear in the opening. To change those, see **3 OPENING**, the lines with `kind: 'film'`.

## Change the moving words

In **3 OPENING**, each role has a `play`:

| play | What the word does |
|---|---|
| `design` | A crop frame stretches the letters |
| `code` | Gets selected, scrambles into code, shows an error, then fixes it |
| `draw` | Turns into outlines with anchor points, then fills with ink |
| `print` | Paper unrolls and the printing colours slide into place |
| `animate` | A playhead runs underneath and each letter jumps |

Any word can use any movement: `{ word: 'photographer', play: 'print', lights: 'brand' },`

## If something goes wrong

- **The page is almost empty.** There is a typing mistake in `content.js`, usually a missing comma or quote. Press F12 in Chrome and open Console: it shows the line number.
- **A yellow box says "Can't find..."** The file name in `content.js` doesn't match the real file. Capital letters count. These boxes only show on your own computer.
- **Nothing changed.** Press Ctrl + F5.

## Folders

```
index.html            the page skeleton, with a note beside each section
content.js            YOUR WORDS, PICTURES, VIDEOS AND LINKS
css/site.css          colours and fonts at the top, then shared styles
css/home.css          homepage layout
css/words.css         how the big words move
js/home.js            puts content.js on the page
js/words.js           runs the moving words
js/brand-scenes.js    the seven playable brands
js/poster-maker.js    the "type your name" posters
js/site.js            menu, bright and dark mode
img/posters           posters
img/graphics          logos and packaging
img/illustrations     illustrations
img/sample            sample photos to replace (sources in SOURCES.txt)
img/logos             project logos
img/mine              an empty place for your own pictures
img/wall, img/web,
img/tel, img/site     project screens used in the opening
video                 films and their covers
demo                  EventRadar, working
sites                 the other projects shown in the frame
```
