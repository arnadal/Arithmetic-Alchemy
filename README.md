# Arithmetic Alchemy

A pixel-art multiplication game for K-12 students. Customers order potions with a target number; click two bottles to multiply them in the cauldron. Find different ways to make the same number for bonus gold and streaks.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Fonts

Put these in `public/fonts/`: `Press_Start_2P/Regular.ttf` (headings) and `Silkscreen/Regular.ttf` + `Silkscreen/Bold.ttf` (text).

Icons: `public/favicon.svg` is the source. Export `app/favicon.ico`, `public/icon-192.png` and `public/icon-512.png` from it.

## Structure

- `config/` game settings (`main.json`, read through `index.js`)
- `lib/` game logic, leaderboard, animations
- `components/` UI and pixel-art SVGs (`components/svg/`)
- `app/` pages and the `/api/leaderboard` route

The leaderboard lives in server memory, so it resets when the server restarts.
