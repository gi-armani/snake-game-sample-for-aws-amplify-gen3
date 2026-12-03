# 🐍 Snake

A simple, frontend-only Snake game built with Next.js. Starter project for the
AWS Amplify Gen 3 workshop — fork it, make it yours, deploy it, then add a
leaderboard.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How to play

- Move with the **arrow keys** or **WASD**.
- Eat the red apples to grow and score.
- Hitting a wall or your own tail ends the game.
- Press **Space** (or click **Start**) to play; your best score is saved in the
  browser.

## Where things live

| File | What it does |
|------|--------------|
| `app/page.tsx` | Page layout and title |
| `app/Game.tsx` | Workshop hook: `handleGameOver(score)` and the space for the leaderboard |
| `app/SnakeGame.tsx` | The game (canvas, loop, controls). Calls `onGameOver(score)` when a game ends |
| `app/theme.ts` | Game colors (snake head, apple colors) |
| `app/globals.css` | Page styles and fonts |

## Next in the workshop

This app is frontend only. During the workshop you will:

1. `aws amplifygen3 local init` and deploy it to a preview URL.
2. Add a backend and a **leaderboard** table (Postgres + migrations).
3. Add sign-in so scores are tied to a user.
4. Deploy to production.
