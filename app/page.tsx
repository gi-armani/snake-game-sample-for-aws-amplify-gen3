import SnakeGame from "./SnakeGame";

export default function Home() {
  return (
    <main>
      <header className="brand">
        <div className="trio" aria-hidden="true">
          <span style={{ background: "#F3C300" }} />
          <span style={{ background: "#AC6F5C" }} />
          <span style={{ background: "#FF6200" }} />
        </div>
        <p className="label">AWS Amplify workshop</p>
      </header>
      <h1>Snake</h1>
      <SnakeGame />
      <p className="hint">Arrow keys or WASD to move · Space to start</p>
    </main>
  );
}
