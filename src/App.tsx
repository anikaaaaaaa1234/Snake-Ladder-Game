import { useState } from "react";
import boardImg from "./assets/board.avif";
import "./App.css";

type MoveMap = Record<number, number>;

const ladders: MoveMap = {
  7: 30,
  16: 33,
  20: 38,
  36: 83,
  50: 68,
  63: 81,
  71: 89,
  86: 97,
};

const snakes: MoveMap = {
  25: 3,
  42: 1,
  56: 48,
  61: 43,
  94: 12,
  92: 67,
  98: 80,
};

const makeAttempts = () => Math.floor(Math.random() * 21) + 30;

const wait = (ms: number) =>
  new Promise((res) => setTimeout(res, ms));

function getGridPosition(square: number) {
  const row = Math.floor((square - 1) / 10);
  const col = (square - 1) % 10;
  const zigzagCol = row % 2 === 0 ? col : 9 - col;

  return {
    gridColumn: zigzagCol + 1,
    gridRow: 10 - row,
  };
}

function App() {
  const [position, setPosition] = useState(0);
  const [dice, setDice] = useState(1);
  const [started, setStarted] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(makeAttempts());
  const [message, setMessage] = useState("Roll 1 to start!");
  const [gameOver, setGameOver] = useState(false);
  const [moving, setMoving] = useState(false);

  async function moveStepByStep(from: number, to: number) {
    for (let step = from + 1; step <= to; step++) {
      setPosition(step);
      await wait(250);
    }
  }

  async function rollDice() {
    if (gameOver || moving) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    if (!started) {
      if (roll !== 1) {
        setMessage(`You rolled ${roll}. Need 1 to start.`);
        return;
      }

      setStarted(true);
      setPosition(1);
      setMessage("Game started at 1.");
      return;
    }

    setMoving(true);

    const newAttempts = attemptsLeft - 1;
    setAttemptsLeft(newAttempts);

    let next = position + roll;

    if (next > 100) {
      setMessage(`You rolled ${roll}. Too high, move skipped.`);
      setMoving(false);
      return;
    }

    setMessage(`You rolled ${roll}. Moving...`);

    await moveStepByStep(position, next);

    if (ladders[next]) {
      const end = ladders[next];

      setMessage(`Ladder! ${next} → ${end}`);

      await wait(300);

      setPosition(end);
      next = end;

      await wait(500);
    } else if (snakes[next]) {
      const end = snakes[next];

      setMessage(`Snake! ${next} → ${end}`);

      await wait(300);

      setPosition(end);
      next = end;

      await wait(500);
    } else {
      setMessage(`Moved to ${next}.`);
    }

    if (next === 100) {
      setGameOver(true);
      setMessage("You win!");
    } else if (newAttempts === 0) {
      setGameOver(true);
      setMessage("Attempts over. Better luck next time.");
    }

    setMoving(false);
  }

  function newGame() {
    setPosition(0);
    setDice(1);
    setStarted(false);
    setAttemptsLeft(makeAttempts());
    setMessage("Roll 1 to start!");
    setGameOver(false);
    setMoving(false);
  }

  return (
    <div className="app">
      <h1>Snake and Ladders</h1>

      <div className="game">
        <div className="board-wrapper">
          <img
            src={boardImg}
            alt="Snake and Ladder Board"
            className="board-img"
          />

          <div className="player-grid">
            {started && (
              <div
                className="player"
                style={getGridPosition(position)}
              >
                🧍
              </div>
            )}
          </div>
        </div>

        <div className="panel">
          <h2>Game Info</h2>

          <p>🎲 : {dice}</p>
          <p>Position: {started ? position : "Not started"}</p>
          <p>Attempts Left: {attemptsLeft}</p>

          <div className="message">{message}</div>

          <button
            onClick={rollDice}
            disabled={gameOver || moving}
          >
            {moving ? "Moving..." : "Roll Dice"}
          </button>

          <button onClick={newGame}>
            New Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;