# Lighthouse Typing Trainer

[![License: MIT](https://img.shields.io/badge/license-MIT-ff7657.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-none-2c5262.svg)](index.html)
[![GitHub Pages](https://img.shields.io/badge/demo-live-ffcf6e.svg)](https://lowkey-daxos.github.io/lighthouse-typing-practice/)

A small browser game for practising ten-finger typing. Words fall from the sky like stars,
you type them before they hit the village and the lighthouse beam does the rest.

**Play it:** https://lowkey-daxos.github.io/lighthouse-typing-practice/

No install, no build step, no dependencies, no tracking.

## Features

- **Two modes**
  - *Falling words* - type the words before they reach the houses. Levels get faster as you go.
  - *Long sentences* - 5 sentences per round with capitals, punctuation, digits and symbols.
- **Four difficulties** - Easy, Medium, Hard and Expert. In word mode it sets word length and speed,
  in sentence mode it sets how hard the text is.
- **Statistics** - live numbers while you play (WPM, accuracy, score) plus a stats screen with the
  current session and all-time totals.
- **Sound** - speaker icon in the header: click to mute, hover for the volume slider.
- Works on desktop browsers with a physical keyboard. Everything runs locally in your browser.

## Controls

| Key | Action |
| --- | --- |
| Letters | Type the falling word (word mode) or the highlighted sentence |
| `Esc` | Pause / resume |
| `Backspace` | Drops the current word target (word mode) |

A wrong key never resets what you already typed, it only counts as a mistake.

## Run locally

Just open `index.html` in a browser. If you prefer a local server:

```sh
python3 -m http.server 8000
```

then go to http://localhost:8000.

## Deploy with GitHub Pages

1. Push this repo to GitHub (public repos get Pages for free).
2. Go to **Settings -> Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, pick `main` and `/ (root)`.
4. After a minute the game is live at `https://lowkey-daxos.github.io/lighthouse-typing-practice/`.

## Project structure

```
.
|-- index.html        page markup
|-- css/
|   `-- style.css     all styles
|-- js/
|   |-- words.js      word lists and sentences (edit this to change the content)
|   `-- game.js       game logic, rendering, sound, stats
|-- LICENSE           MIT
`-- README.md
```

## Customising

- **Words and sentences:** edit `js/words.js`. Use plain letters without accents in the word lists.
  Difficulty is picked by word length, see `DIFF` at the top of `js/game.js`.
- **Look:** colours are CSS variables at the top of `css/style.css`.

## Privacy

The game makes no network requests and sets no cookies. Settings, volume and statistics are stored
in your browser's `localStorage` under the key `lighthouse-typing` and never leave your device.
Clearing site data resets them.

## Author

**lowkey-daxos**

- GitHub: [@lowkey-daxos](https://github.com/lowkey-daxos)
- Project: [lighthouse-typing-practice](https://github.com/lowkey-daxos/lighthouse-typing-practice)

## License

[MIT](LICENSE) (c) 2026 lowkey-daxos
