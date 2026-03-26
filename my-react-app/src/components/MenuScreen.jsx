import React, { useState } from 'react';
import './MenuScreen.css';

function MenuScreen({ onStartGame }) {
  const [overs, setOvers] = useState(2);
  const [wickets, setWickets] = useState(2);
  const [jerseyColor, setJerseyColor] = useState('#0860c4'); // Default Blue

  const handleStart = () => {
    // Pass the selected settings back to App.jsx
    onStartGame({ overs, wickets, jerseyColor });
  };

  return (
    <div className="menu-screen">
      <div className="menu-card">
        <h1>2D Cricket Pro</h1>
        <p>Set your match rules and play!</p>

        <div className="settings-group">
          <label>
            Total Overs:
            <select value={overs} onChange={(e) => setOvers(Number(e.target.value))}>
              <option value={1}>1 Over</option>
              <option value={2}>2 Overs</option>
              <option value={5}>5 Overs</option>
            </select>
          </label>

          <label>
            Total Wickets:
            <select value={wickets} onChange={(e) => setWickets(Number(e.target.value))}>
              <option value={1}>1 Wicket</option>
              <option value={2}>2 Wickets</option>
              <option value={5}>5 Wickets</option>
              <option value={10}>10 Wickets</option>
            </select>
          </label>

          <label>
            Team Jersey Color:
            <input 
              type="color" 
              value={jerseyColor} 
              onChange={(e) => setJerseyColor(e.target.value)} 
            />
          </label>
        </div>

        <button className="start-btn" onClick={handleStart}>
          START MATCH
        </button>
      </div>
    </div>
  );
}

export default MenuScreen;