# Spot the Difference — Three Little Worlds

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/KaderMichaels/makefun-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/KaderMichaels/makefun-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A polished, fully offline spot-the-difference game for the desktop browser.
Every scene is **drawn in code as SVG** — there are no image assets and no
external dependencies, so it runs anywhere with a browser.

## How to play

Open `index.html` in any modern browser (double-click works), or serve the
folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

- Two pictures sit side by side: **Original** and **Changed**.
- Each level hides exactly **7 differences**. Click a differing spot on
  *either* picture — a correct find rings green on both sides.
- A wrong click costs **25 points** and shakes the board. Clicking an
  already-found difference is free.
- Correct finds score **100 points**, plus a streak bonus (+10 per
  consecutive find, up to +50) and an end-of-level time bonus.
- You get **3 hints** per level (−30 points each): a pulsing golden ring
  briefly marks one remaining difference.
- Finish a level to earn 1–3 stars based on misses, hints and time versus
  par. Best scores and completed levels are remembered in `localStorage`.
- Keyboard: `H` hint, `R` restart, `1`–`3` switch level.
- Deep link: `index.html?level=2` opens a specific level directly.

## The three levels

| # | Scene | Par | Flavour |
|---|-------|-----|---------|
| 1 | ☕ Morning Café | 1:30 | Warm light, a sleepy cat, cake under glass |
| 2 | 🌅 Lighthouse at Dusk | 1:40 | Sunset sea, a sailboat, a one-clawed-crab mystery |
| 3 | 🏮 Night Market | 1:50 | Lanterns, steam, string lights and balloons |

Differences are designed to be *fair but sneaky*: a clock showing another
time, a lamp gone dark, a missing cherry / bell / claw / balloon, a price
that quietly went up by a dollar, a full moon turning crescent, and so on.
Each find pops a toast naming what changed, so the game teaches you what to
look for next time.

## Tech notes

- `index.html` — page shell: header, level tabs, HUD, twin boards, win modal.
- `style.css` — dark glassy UI, gradient title, marker / shake / confetti
  animations, responsive stacking on narrow screens, reduced-motion support.
- `app.js` — the whole game:
  - Three scene functions (`cafeScene`, `lighthouseScene`, `marketScene`)
    each take `v = 0` (original) or `v = 1` (changed) and return an SVG
    string for an 800×600 canvas. The changed variant flips exactly the
    seven details listed in that level's `diffs` array, so the artwork and
    the answer key can never drift apart.
  - Clicks are converted into scene coordinates and matched against the
    nearest difference within its radius, so hit-testing is resolution
    independent.
  - Tiny WebAudio sound effects (find / miss / hint / win fanfare) are
    synthesised in code — no audio files — with a mute toggle.
  - Score, streaks, timer, hints, stars, confetti and `localStorage`
    bests/completion are all vanilla JS.

No build step, no packages, no network. Just open and play.
