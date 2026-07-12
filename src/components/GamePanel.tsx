type GamePanelProps = {
  dice: number;
  position: number;
  started: boolean;
  attemptsLeft: number;
  message: string;
  gameOver: boolean;
  moving: boolean;
  rollDice: () => void;
  newGame: () => void;
};

function GamePanel({
  dice,
  position,
  started,
  attemptsLeft,
  message,
  gameOver,
  moving,
  rollDice,
  newGame,
}: GamePanelProps) {
  return (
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
  );
}

export default GamePanel;