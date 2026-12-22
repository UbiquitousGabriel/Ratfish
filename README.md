# Ratfish

**A game by Gabriel Aguilar**

Someone drops a phone through a sewer grate. The Ratfish picks it up, discovers Chad’s dating profile, and decides to take his chances. One of those chances is a toaster.

I’m Gabriel Aguilar. I wrote Ratfish and drew the original notebook sketches that shaped this edition. I wanted it to feel like a grimy picture book you could play with one thumb.

The paper edition includes AI-assisted illustrations based on those drawings. It contains strong language.

## Play locally

Open [docs/index.html](docs/index.html) in a browser, or run this from the repository root with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the local game](http://127.0.0.1:8000/docs/). Tap a line, swipe the illustration or press the matching arrow key. Progress and sound preferences stay in the current browser. A new domain starts a fresh save. The game opens on the cover, where returning players can continue. Start over clears the saved place and returns to the cover.

## Publish on GitHub Pages

1. Unzip the archive. Put its contents directly in your GitHub repository so that `docs/index.html` sits one folder below the repository root. Keep the hidden `docs/.nojekyll` file and the original filename capitalization.
2. Commit and push to `main`. A public repository makes the story and original game assets downloadable. Choose visibility deliberately.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/docs**, then **Save**.
4. When the deployment finishes, use **Visit site** on the Pages screen. The usual project address is `https://USERNAME.github.io/REPOSITORY/`. Leave `/docs` out of that public URL.
5. Open the link in a fresh browser session. Check the creator credit, start a game, swipe a profile, toggle sound, and reload to verify the save.

Future updates use the same publishing folder. When you change `style.css`, `data.js` or `play.js`, raise the `?v=` number beside it in `index.html` so phones load the new file instead of a saved one. No dependency install, build command, external fonts, API keys or backend are needed.

[GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit and verify

| File | Purpose |
| --- | --- |
| docs/index.html | Page metadata, language and controls |
| docs/play.js | Scene rendering, creator credits, input, audio and local saves |
| docs/data.js | All 39 scenes, 67 choices, five endings and the illustration manifest |
| docs/style.css | Responsive paper layout, typography and focus styles |
| docs/art, docs/pen, docs/type | 57 WebP drawings, ink lettering, icons and bundled fonts |
| DESIGN_NOTES.md | Design decisions and primary references |
| verify.mjs | Offline content checks and a simulated GitHub Pages project URL |

Run `node verify.mjs` with Node 18 or newer for the optional verification step. Node is unnecessary for playing or hosting. The bundled Liberation Mono license is in [docs/type/LICENSE.txt](docs/type/LICENSE.txt).
