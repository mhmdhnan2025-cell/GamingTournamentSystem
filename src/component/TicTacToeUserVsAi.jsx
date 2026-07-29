import React, { useState, useEffect } from "react";

export default function TicTacToeUserVsAI({ onFinish }) {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X"); // user starts

  // Check winner
  const checkWinner = (b) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for (let [a,b1,c] of lines) if (b[a] && b[a]===b[b1] && b[a]===b[c]) return b[a];
    return null;
  };

  const handleClick = (i) => {
    if (board[i] !== "" || checkWinner(board) || turn !== "X") return;
    const newBoard = board.slice();
    newBoard[i] = "X";
    setBoard(newBoard);
    setTurn("O");
  };

  useEffect(() => {
    const winner = checkWinner(board);
    if (winner) { onFinish(winner); return; }
    if (!board.includes("")) { onFinish("Draw"); return; }

    if (turn === "O") {
      const emptyCells = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
      const move = emptyCells[Math.floor(Math.random()*emptyCells.length)];
      const newBoard = board.slice();
      newBoard[move] = "O";
      setTimeout(() => { setBoard(newBoard); setTurn("X"); }, 500);
    }
  }, [board, turn, onFinish]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Tic Tac Toe</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,60px)", gap:"5px", justifyContent:"center" }}>
        {board.map((cell,idx)=>(
          <div key={idx} onClick={()=>handleClick(idx)}
            style={{
              width:"60px",height:"60px",display:"flex",
              alignItems:"center",justifyContent:"center",
              fontSize:"24px",backgroundColor:"#f0f0f0",
              cursor:"pointer",borderRadius:"6px",border:"1px solid #ccc"
            }}>{cell}</div>
        ))}
      </div>
    </div>
  );
}
