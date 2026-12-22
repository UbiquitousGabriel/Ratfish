# Ratfish handoff report, December 22, 2026

Ratfish is a game by Gabriel Aguilar. The script, illustrations, lettering, credits and layout are preserved. It has not been published.

## What changed

| File | Change |
| --- | --- |
| docs/data.js | Added each drawing's width and height. No story text changed |
| docs/play.js | Holds each drawing's space while it loads. Loads the next scene's first drawing ahead of time, unless the phone is set to save data. Keeps `>:(` on one line. Shows a larger drawing on sideways phones |
| docs/style.css | Supports the two changes above, and shows text right away while the bundled font loads |
| docs/index.html, docs/pen/icon-180.png | Home Screen icon for iPhone and iPad, made from the existing app icon drawing |
| verify.mjs | Also checks that every drawing has a size |

Before the fix, the first choice moved by up to 1,273 px on the intro and 431 px on Mikael's ending while art loaded on a slow connection. It now moves 0 px.

## What was checked

- `node verify.mjs` passes: 39 scenes, 67 choices, 5 endings, 57 drawings, 85 project-relative paths with exact capitalization.
- The full script matches the original Ink build word for word, including profanity and the (MATCH) and (UNMATCH) labels.
- Served from a nested path (`/Ratfish/`) with no missing files and no outside requests.
- All 39 scenes and the cover at 360 x 640, 390 x 844, 320 x 568, 844 x 390 and 1440 x 900: nothing cut off, no sideways scrolling, every choice at least 56 px tall, right above up above left.
- At 360 x 640, 390 x 844 and desktop, every cover, profile, chat and result fits without scrolling. Smaller and sideways screens scroll on some pages.
- Touch in Chromium: short drag, match, unmatch, all three replies in every three-way chat, long pages scrolling without choosing.
- The same three-way replies by tap and arrow key, and all 67 choices by tap.
- Reload, saved sound setting, start over, all five endings with the credit, blocked storage, reduced motion, Tab and Enter.
- All scenes and one mouse drag in the Firefox and WebKit engines. WebKit is the engine behind Safari.
- Finished screens at 360, 390 and 1440 wide match the supplied version pixel for pixel, except the repaired `>:(`.

## Not tested

- A physical phone, including iPhone Safari itself, sound heard through a speaker, and vibration.
- A screen reader.
- The live GitHub Pages address, because the game has not been published.

## Publish on GitHub Pages

1. Create a repository on GitHub, for example `Ratfish`. A public one lets anyone download the files.
2. Put everything from this ZIP in it so that `docs` sits at the top level. Include the hidden file `docs/.nojekyll`.
3. Commit and push to `main`.
4. Open Settings, then Pages. Under Build and deployment choose Deploy from a branch, then `main` and `/docs`, then Save.
5. When it finishes, choose Visit site. The address will look like `https://ubiquitousgabriel.github.io/Ratfish/`, without `/docs`.
6. Play one match on your phone.
