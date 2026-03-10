import React from 'react';
import Square from './Square';
import { useGame } from '../hooks/useGame';

export default function Board() {
  const { squares, winner, isDraw, xIsNext, playMove, reset } = useGame(true);

  return (
    <div className="game-container">
      <div className="status-card">
        {winner ? `Winner: ${winner}` : isDraw ? "Draw!" : `Turn: ${xIsNext ? 'X' : 'O'}`}
      </div>
      
      <div className="board-grid">
        {squares.map((val, i) => (
          <Square key={i} value={val} onClick={() => playMove(i)} />
        ))}
      </div>

      <button className="reset-btn" onClick={reset}>New Game</button>
    </div>
  );
}