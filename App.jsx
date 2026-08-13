import  { useState } from 'react';
import './App.css';

export default function App() {
  // Array(9).fill(null) creates ['', '', '', '', '', '', '', '', '']
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  // Calculate the game status
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);
  
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Game Status: Draw!";
  } else {
    status = `Next Player: ${isXNext ? 'X' : 'O'}`;
  }

  // Handle player clicks
  const handleClick = (index) => {
    // If square is filled or game is won, do nothing
    if (board[index] || winner) return;

    const newBoard = [...board]; // Create a copy to maintain immutability
    newBoard[index] = isXNext ? 'X' : 'O';
    
    setBoard(newBoard);
    setIsXNext(!isXNext); // Switch turns
  };

  // Reset the state to restart the game
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="game-container">
      <h1>Tic-Tac-Toe</h1>
      <div className="status-message">{status}</div>
      
      <div className="board-grid">
        {board.map((value, index) => (
          <button 
            key={index} 
            className={`square-btn ${value}`}
            onClick={() => handleClick(index)}
          >
            {value}
          </button>
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        Restart Game
      </button>
    </div>
  );
}

// Helper function to check all 8 possible winning combinations
function calculateWinner(squares) {
  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical columns
    [0, 4, 8], [2, 4, 6]             // Diagonal lines
  ];

  for (let i = 0; i < winningLines.length; i++) {
    const [a, b, c] = winningLines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Returns 'X' or 'O'
    }
  }
  return null;
}
