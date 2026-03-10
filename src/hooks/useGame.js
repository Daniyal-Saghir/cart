import { useState, useEffect } from 'react';
import { calculateWinner } from '../utils/helpers';
import { getBestMove } from '../utils/minimax';

export function useGame(isPvE = true) {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(s => s !== null);

  
  useEffect(() => {
    if (isPvE && !xIsNext && !winner && !isDraw) {
      const timer = setTimeout(() => {
        const cpuMove = getBestMove([...squares]);
        playMove(cpuMove);
      }, 500); 
      return () => clearTimeout(timer);
    }
  }, [xIsNext, isPvE]);

  function playMove(i) {
    if (winner || squares[i]) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  const reset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  return { squares, xIsNext, winner, isDraw, playMove, reset };
}