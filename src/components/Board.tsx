import boardImg from "../assets/board.avif";

type BoardProps = {
  started: boolean;
  position: number;
  getGridPosition: (square: number) => {
    gridColumn: number;
    gridRow: number;
  };
};

function Board({
  started,
  position,
  getGridPosition,
}: BoardProps) {
  return (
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
  );
}

export default Board;