import React, { useState } from "react";
import TicTacToeUserVsAI from "../component/TicTacToeUserVsAi.jsx";

const initialGames = [
  { id: 1, name: "Tic Tac Toe", time: "12:00 PM", matchesPlayed: 0, results: [], feedback: "" },
  { id: 2, name: "Chess", time: "2:00 PM", matchesPlayed: 0, results: [], feedback: "" },
  { id: 3, name: "Checkers", time: "4:00 PM", matchesPlayed: 0, results: [], feedback: "" },
];

export default function Schedule() {
  const [games, setGames] = useState(initialGames);
  const [activeGame, setActiveGame] = useState(null);
  const [editingFeedbackFor, setEditingFeedbackFor] = useState(null);
  const [feedbackInput, setFeedbackInput] = useState("");

  const handleGameResult = (gameId, result) => {
    setGames(prev => prev.map(game => {
      if (game.id===gameId) {
        const newResults = [...game.results, result];
        return {...game, matchesPlayed: newResults.length, results: newResults};
      }
      return game;
    }));
    setActiveGame(null);
  };

  const handleFeedbackSave = async (gameId) => {
    // backend save optional
    setGames(prev => prev.map(game => {
      if (game.id===gameId) return {...game, feedback: feedbackInput};
      return game;
    }));
    setEditingFeedbackFor(null);
    setFeedbackInput("");
  };

  return (
    
    <div style={{ padding:"20px" }}>
      <h2 style={{ textAlign:"center" }}>Tournament Schedule</h2>
      {games.map(game=>(
        <div key={game.id} style={{
          margin:"20px auto",padding:"20px",
          maxWidth:"600px",backgroundColor:"#fff",
          borderRadius:"10px",boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
        }}>
          <h3>{game.name}</h3>
          <p>Time: {game.time}</p>
          <p>Matches Played: {game.matchesPlayed}/3</p>
          <p>Results: {game.results.join(", ") || "Pending"}</p>
          {game.feedback && <p><strong>Feedback:</strong> {game.feedback}</p>}

          {/* Play button appears only if matchesPlayed <3 and only one game at a time */}
          {game.matchesPlayed<3 && activeGame===null && (
            <button onClick={()=>setActiveGame(game.id)} style={{marginTop:"10px",padding:"10px 20px"}}>Play</button>
          )}

          {/* Feedback button appears only after 3 matches */}
          {game.matchesPlayed===3 && !game.feedback && (
            <button onClick={()=>setEditingFeedbackFor(game.id)} style={{marginTop:"10px",padding:"10px 20px"}}>Add Feedback</button>
          )}

          {/* Feedback input */}
          {editingFeedbackFor===game.id && (
            <div style={{marginTop:"10px"}}>
              <input type="text" value={feedbackInput} onChange={e=>setFeedbackInput(e.target.value)} placeholder="Enter feedback" style={{padding:"8px",width:"70%",marginRight:"10px"}} />
              <button onClick={()=>handleFeedbackSave(game.id)} style={{padding:"8px 12px"}}>Save</button>
            </div>
          )}
        </div>
      ))}

      {/* Active Tic Tac Toe Game */}
      {activeGame && (
        <TicTacToeUserVsAI onFinish={(result)=>handleGameResult(activeGame,result)} />
      )}
    </div>
  );
}
