import React, { useState, useEffect, useRef } from 'react';
import Batsman from './Batsman';
import './CricketGameScreen.css';
import stadiumBackground from './stadium-night.jpg';

// --- PROBABILITY CONFIGURATIONS ---
const AGGRESSIVE_STANCE = [
  { outcome: 'W', prob: 0.40, color: '#ff3333', label: 'OUT' },
  { outcome: '0', prob: 0.10, color: '#999999', label: '0' },
  { outcome: '1', prob: 0.10, color: '#ff00ff', label: '1' },
  { outcome: '2', prob: 0.10, color: '#00ccff', label: '2' },
  { outcome: '3', prob: 0.05, color: '#ff9900', label: '3' },
  { outcome: '4', prob: 0.10, color: '#55ff00', label: '4' },
  { outcome: '6', prob: 0.15, color: '#ffdd00', label: '6' }
];

const DEFENSIVE_STANCE = [
  { outcome: 'W', prob: 0.10, color: '#ff3333', label: 'OUT' },
  { outcome: '0', prob: 0.30, color: '#999999', label: '0' },
  { outcome: '1', prob: 0.30, color: '#ff00ff', label: '1' },
  { outcome: '2', prob: 0.15, color: '#00ccff', label: '2' },
  { outcome: '3', prob: 0.05, color: '#ff9900', label: '3' },
  { outcome: '4', prob: 0.08, color: '#55ff00', label: '4' },
  { outcome: '6', prob: 0.02, color: '#ffdd00', label: '6' }
];

const MAX_BALLS = 12; // 2 Overs
const MAX_WICKETS = 2;

const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

const CricketGameScreen = () => {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [isAggressive, setIsAggressive] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("Select stance and HIT!");
  const [activeBar, setActiveBar] = useState(DEFENSIVE_STANCE);

  const [sliderPos, setSliderPos] = useState(0);
  const [isSliderMoving, setIsSliderMoving] = useState(true);
  
  const direction = useRef(1);
  const timerRef = useRef(null); // NEW: Reference to hold the interval ID for instant killing!

  useEffect(() => {
    const baseStance = isAggressive ? AGGRESSIVE_STANCE : DEFENSIVE_STANCE;
    setActiveBar(shuffleArray(baseStance));
  }, [isAggressive, balls]);

  // Slider Animation
  useEffect(() => {
    if (!isSliderMoving || gameOver) return;
    
    // Save the interval to our ref so we can kill it instantly later
    timerRef.current = setInterval(() => {
      setSliderPos((prev) => {
        let speed = isAggressive ? 2.8 : 1.8; 
        let nextPos = prev + (direction.current * speed);
        if (nextPos >= 100) { direction.current = -1; return 100; } 
        else if (nextPos <= 0) { direction.current = 1; return 0; }
        return nextPos;
      });
    }, 16);
    
    return () => clearInterval(timerRef.current);
  }, [isSliderMoving, gameOver, isAggressive]);

  const handleHit = () => {
    if (!isSliderMoving || gameOver) return;
    
    // INSTANT FREEZE: Kill the interval directly before React even renders
    clearInterval(timerRef.current); 
    setIsSliderMoving(false);

    let accumulatedProb = 0;
    let hitResult = null;

    // We capture the exact slider position at the millisecond of the click
    for (let item of activeBar) {
      accumulatedProb += (item.prob * 100);
      if (sliderPos <= accumulatedProb) {
        hitResult = item.outcome;
        break;
      }
    }

    let newWickets = wickets;
    let newRuns = runs;

    if (hitResult === 'W') {
      newWickets += 1;
      setMessage("OUT!");
    } else {
      const runsScored = parseInt(hitResult);
      newRuns += runsScored;
      setMessage(`Scored ${runsScored} Runs!`);
    }

    const newBalls = balls + 1;
    setRuns(newRuns);
    setWickets(newWickets);
    setBalls(newBalls);

    if (newWickets >= MAX_WICKETS || newBalls >= MAX_BALLS) {
      setTimeout(() => setGameOver(true), 1000);
    } else {
      setTimeout(() => {
        setIsSliderMoving(true);
        setMessage("Ready...");
      }, 1500);
    }
  };

  const restartGame = () => {
    setRuns(0); setWickets(0); setBalls(0);
    setIsAggressive(false); setGameOver(false);
    setMessage("Select stance and HIT!");
    setIsSliderMoving(true); setSliderPos(0);
  };

  const getOversDisplay = () => `${Math.floor(balls / 6)}.${balls % 6}`;

  return (
    <div className="full-screen-container" style={{ backgroundImage: `url(${stadiumBackground})` }}>
      {/* HUD BORDERS */}
      <div className="hud-top"><div className="hud-box red">0 Runs</div><div className="hud-box red">Out</div><div className="hud-box red">0 Runs</div><div className="hud-box gold">6 Runs</div></div>
      <div className="hud-left"><div className="hud-box gold text-vert">6 Runs</div><div className="hud-box lime text-vert">4 Runs</div><div className="hud-box red text-vert">0 Runs</div><div className="hud-box red text-vert out-tall">Out</div></div>
      <div className="hud-right"><div className="hud-box red text-vert">Out</div><div className="hud-box lime text-vert">4 Runs</div><div className="hud-box blue text-vert">2 Runs</div><div className="hud-box pink text-vert">1 Runs</div><div className="hud-box red text-vert">0 Runs</div></div>

      <div className="scoreboard-panel">
        <p>Runs/Wkt <span>{runs}/{wickets}</span></p>
        <p>Overs <span>{getOversDisplay()} / 2.0</span></p>
      </div>

      <div className="game-message">{message}</div>

      <div className="batsman-wrapper">
        <Batsman isSwinging={!isSliderMoving && !gameOver} isAggressive={isAggressive} />
      </div>

      {!gameOver ? (
        <div className="controls-panel">
          <button 
            className="stance-btn" 
            style={{ backgroundColor: isAggressive ? '#ff3333' : '#0099ff' }}
            // Also updated the stance button to onPointerDown for instant swapping
            onPointerDown={() => setIsAggressive(!isAggressive)}
            disabled={!isSliderMoving}
          >
            Mode: {isAggressive ? "AGGRESSIVE" : "DEFENSIVE"}
          </button>

          <div className="power-bar-container">
            {activeBar.map((item, index) => (
              <div 
                key={index} 
                className="power-segment" 
                style={{ width: `${item.prob * 100}%`, backgroundColor: item.color }}
              >
                {item.prob >= 0.08 && item.label}
              </div>
            ))}
            <div className="slider-indicator" style={{ left: `${sliderPos}%` }}></div>
          </div>

          <button 
            className="hit-btn" 
            // NEW: onPointerDown fires instantly on press!
            onPointerDown={handleHit} 
            disabled={!isSliderMoving}
          >
            PLAY SHOT
          </button>
        </div>
      ) : (
        <div className="game-over-screen">
          <h1>INNINGS OVER</h1>
          <h2>Total Score: {runs}/{wickets}</h2>
          <button className="restart-btn" onPointerDown={restartGame}>PLAY AGAIN</button>
        </div>
      )}
    </div>
  );
};

export default CricketGameScreen;