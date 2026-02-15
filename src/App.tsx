import { useGame } from './hooks/useGame';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import './App.css';

function App() {
  const {
    board, turn, moveCount, winner, selectedCell, validTargets,
    playerRole, setPlayerRole, resetGame, handleCellClick
  } = useGame();

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">Ludus Coriovalli</h1>
        <p className="subtitle">The Game of Coriovallum · c. 250–476 AD</p>
      </div>

      <div className="game-container">
        <GameControls
          turn={turn}
          moveCount={moveCount}
          winner={winner}
          onReset={resetGame}
          playerRole={playerRole}
          onRoleChange={setPlayerRole}
          round={1}
        />

        <Board
          board={board}
          onCellClick={handleCellClick}
          selectedCell={selectedCell}
          validTargets={validTargets}
          turn={turn}
        />
      </div>

      <div className="footer">
        Based on research by W. Crist et al. · Antiquity 100.409 (2026)<br />
        AI Implementation
      </div>
    </div>
  );
}

export default App;
