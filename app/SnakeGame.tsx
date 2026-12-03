"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  APPLE_COLORS,
  BOARD_BG,
  EYE,
  GRID_LINE,
  SMILE_ORANGE,
  START_BODY,
} from "./theme";

const COLS = 24;
const ROWS = 24;
const CELL = 20;
const SPEED_MS = 110;
const BEST_KEY = "snake-best-score";

type Point = { x: number; y: number };
type Segment = Point & { color: string };

type SnakeGameProps = {
  /** Called once when a game ends, with the final score. */
  onGameOver?: (score: number) => void;
};

export default function SnakeGame({ onGameOver }: SnakeGameProps) {
  // Keep the latest callback in a ref so a new function from the parent
  // doesn't restart the game loop.
  const onGameOverRef = useRef(onGameOver);
  useEffect(() => {
    onGameOverRef.current = onGameOver;
  }, [onGameOver]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Mutable game state kept in refs so the game loop never reads stale values.
  const snakeRef = useRef<Segment[]>([]);
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const appleRef = useRef<Segment>({ x: 0, y: 0, color: APPLE_COLORS[0] });
  const appleCountRef = useRef(0);
  const loopRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const scoreRef = useRef(0);
  const bestRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Field
    ctx.fillStyle = BOARD_BG;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Square grid
    ctx.strokeStyle = GRID_LINE;
    ctx.lineWidth = 1;
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath();
      ctx.moveTo(x * CELL + 0.5, 0);
      ctx.lineTo(x * CELL + 0.5, ROWS * CELL);
      ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL + 0.5);
      ctx.lineTo(COLS * CELL, y * CELL + 0.5);
      ctx.stroke();
    }

    // Apple: a solid color block with a small black mark in the middle
    const a = appleRef.current;
    ctx.fillStyle = a.color;
    ctx.fillRect(a.x * CELL + 2, a.y * CELL + 2, CELL - 4, CELL - 4);
    ctx.fillStyle = EYE;
    ctx.fillRect(a.x * CELL + CELL / 2 - 2, a.y * CELL + CELL / 2 - 2, 4, 4);

    // Snake: each segment is a block in the color of the apple it came from
    const snake = snakeRef.current;
    for (let i = snake.length - 1; i >= 0; i--) {
      ctx.fillStyle = snake[i].color;
      ctx.fillRect(snake[i].x * CELL, snake[i].y * CELL, CELL, CELL);
    }

    // Eyes on the head, facing where it moves (always black)
    if (snake.length > 0) {
      const h = snake[0];
      const d = dirRef.current;
      const cx = h.x * CELL + CELL / 2;
      const cy = h.y * CELL + CELL / 2;
      const fwd = 4;
      const side = 4;
      const eyes = [
        { x: cx + d.x * fwd - d.y * side, y: cy + d.y * fwd + d.x * side },
        { x: cx + d.x * fwd + d.y * side, y: cy + d.y * fwd - d.x * side },
      ];
      ctx.fillStyle = EYE;
      for (const e of eyes) ctx.fillRect(e.x - 2, e.y - 2, 4, 4);
    }
  }, []);

  const placeApple = useCallback(() => {
    let p: Point;
    const color = APPLE_COLORS[appleCountRef.current % APPLE_COLORS.length];
    appleCountRef.current += 1;
    do {
      p = {
        x: Math.floor(Math.random() * COLS),
        y: Math.floor(Math.random() * ROWS),
      };
    } while (snakeRef.current.some((s) => s.x === p.x && s.y === p.y));
    appleRef.current = { ...p, color };
  }, []);

  const resetBoard = useCallback(() => {
    const cx = Math.floor(COLS / 2);
    const cy = Math.floor(ROWS / 2);
    snakeRef.current = [
      { x: cx, y: cy, color: SMILE_ORANGE },
      { x: cx - 1, y: cy, color: START_BODY[0] },
      { x: cx - 2, y: cy, color: START_BODY[1] },
    ];
    appleCountRef.current = 0;
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    placeApple();
  }, [placeApple]);

  const stopLoop = useCallback(() => {
    if (loopRef.current !== null) {
      window.clearInterval(loopRef.current);
      loopRef.current = null;
    }
  }, []);

  const endGame = useCallback(() => {
    stopLoop();
    runningRef.current = false;
    setRunning(false);
    setGameOver(true);
    if (scoreRef.current > bestRef.current) {
      bestRef.current = scoreRef.current;
      setBest(scoreRef.current);
      try {
        window.localStorage.setItem(BEST_KEY, String(scoreRef.current));
      } catch {
        // ignore storage errors
      }
    }
    onGameOverRef.current?.(scoreRef.current);
  }, [stopLoop]);

  const step = useCallback(() => {
    dirRef.current = nextDirRef.current;
    const head = snakeRef.current[0];
    const nh = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

    // Wall collision
    if (nh.x < 0 || nh.x >= COLS || nh.y < 0 || nh.y >= ROWS) {
      endGame();
      return;
    }

    const eating = nh.x === appleRef.current.x && nh.y === appleRef.current.y;

    // Self collision (the tail cell is free this tick unless we grow)
    const body = eating ? snakeRef.current : snakeRef.current.slice(0, -1);
    if (body.some((s) => s.x === nh.x && s.y === nh.y)) {
      endGame();
      return;
    }

    const old = snakeRef.current;
    if (eating) {
      // Grow: the head moves on, and the apple's color fills the cell it left,
      // right behind the head. The rest of the body stays where it is.
      snakeRef.current = [
        { ...nh, color: SMILE_ORANGE },
        { x: head.x, y: head.y, color: appleRef.current.color },
        ...old.slice(1),
      ];
      scoreRef.current += 1;
      setScore(scoreRef.current);
      placeApple();
    } else {
      // Move: every block slides into the cell ahead of it and keeps its color.
      const moved: Segment[] = [{ ...nh, color: SMILE_ORANGE }];
      for (let i = 1; i < old.length; i++) {
        moved.push({ x: old[i - 1].x, y: old[i - 1].y, color: old[i].color });
      }
      snakeRef.current = moved;
    }
    draw();
  }, [draw, endGame, placeApple]);

  const startGame = useCallback(() => {
    stopLoop();
    resetBoard();
    scoreRef.current = 0;
    setScore(0);
    setGameOver(false);
    runningRef.current = true;
    setRunning(true);
    draw();
    loopRef.current = window.setInterval(step, SPEED_MS);
  }, [draw, resetBoard, step, stopLoop]);

  const setDirection = useCallback((x: number, y: number) => {
    const cur = dirRef.current;
    // Can't reverse directly into yourself.
    if (x === -cur.x && y === -cur.y) return;
    nextDirRef.current = { x, y };
  }, []);

  // Load best score, draw the idle board, wire up keyboard.
  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(BEST_KEY) || 0);
      if (!Number.isNaN(saved)) {
        bestRef.current = saved;
        setBest(saved);
      }
    } catch {
      // ignore
    }

    resetBoard();
    draw();

    const onKey = (e: KeyboardEvent) => {
      // Let people type in form fields (for example a player name) without
      // moving the snake or restarting the game.
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) {
        return;
      }
      const k = e.key.toLowerCase();
      if (
        ["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(
          e.key.toLowerCase()
        ) ||
        e.key === " "
      ) {
        e.preventDefault();
      }
      switch (k) {
        case "arrowup":
        case "w":
          setDirection(0, -1);
          break;
        case "arrowdown":
        case "s":
          setDirection(0, 1);
          break;
        case "arrowleft":
        case "a":
          setDirection(-1, 0);
          break;
        case "arrowright":
        case "d":
          setDirection(1, 0);
          break;
        case " ":
        case "enter":
          if (!runningRef.current) startGame();
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopLoop();
    };
  }, [draw, resetBoard, setDirection, startGame, stopLoop]);

  return (
    <>
      <div className="stats">
        <div className="stat score">
          <span className="k">Score</span>
          <span className="v">{score}</span>
        </div>
        <div className="stat best">
          <span className="k">Best</span>
          <span className="v">{best}</span>
        </div>
      </div>

      <div className="board">
        <canvas ref={canvasRef} width={COLS * CELL} height={ROWS * CELL} />
        {!running && (
          <div className="overlay">
            <div className="title">{gameOver ? "Game Over" : "Snake"}</div>
            {gameOver && <p className="sub">You scored {score}</p>}
            <button onClick={startGame}>
              {gameOver ? "Play again" : "Start"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
