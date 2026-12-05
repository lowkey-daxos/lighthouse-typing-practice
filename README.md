# Lighthouse Typing Trainer

A typing game in the browser. Words fall from the top of the screen and you type them before they hit the houses. The lighthouse beam takes care of the ones you get right.

**Play:** https://lowkey-daxos.github.io/lighthouse-typing-practice/

<img src="docs/screenshot.png" alt="Words falling towards the village in falling-words mode" width="720">

## What's in it

- **Falling words.** Words drop faster with each level. Four difficulties change word length and fall speed.
- **Long sentences.** Five sentences per round, with capitals, punctuation, digits and symbols.
- **Stats.** WPM, accuracy and score while you play, plus session and all-time totals.
- **Sound.** Synthesised bleeps, no audio files. The speaker icon in the header mutes them.

It is plain HTML, CSS and JavaScript with no dependencies or build step, and it needs a physical keyboard, so desktop only.

## Controls

| Key | Action |
| --- | --- |
| Letters | Type the falling word, or the highlighted sentence |
| `Esc` | Pause and resume |
| `Backspace` | Drop the current word (word mode) |

A wrong key counts as a mistake but does not reset what you already typed.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## GitHub Pages

1. Push the repo to GitHub.
2. Go to Settings, then Pages.
3. Under Build and deployment choose Deploy from a branch, `main`, `/ (root)`.

The game ends up at `https://lowkey-daxos.github.io/lighthouse-typing-practice/`.

## Files

```
index.html        page markup
css/style.css     all styles
js/words.js       word lists and sentences
js/game.js        game logic, canvas rendering, sound, stats
```

## Tweaking it

Words and sentences are in `js/words.js`, kept as plain letters because the matching ignores accents. Difficulty ranges are in `DIFF` near the top of `js/game.js`. Colours are CSS variables at the top of `css/style.css`.

Settings, volume and stats are stored in `localStorage` under `lighthouse-typing`. Nothing leaves the browser.

## License

MIT, see [LICENSE](LICENSE). Made by [lowkey-daxos](https://github.com/lowkey-daxos).
