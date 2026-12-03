"use client";

import SnakeGame from "./SnakeGame";

export default function Game() {
  // Workshop hook: runs once each time a game ends, with the final score.
  // This is where you will save the score to the leaderboard.
  function handleGameOver(score: number) {
    void score;
  }

  return (
    <>
      <SnakeGame onGameOver={handleGameOver} />

      {/* Workshop: the leaderboard goes here. */}
      <section className="leaderboard" aria-label="Leaderboard"></section>
    </>
  );
}
