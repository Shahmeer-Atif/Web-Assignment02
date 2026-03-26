import React, { useState, useRef } from 'react';
import Batsman from './Batsman';
import PowerBar from './PowerBar';
import Wickets from './Wickets'; 
import './GameScreen.css';

// --- EXPANDED DYNAMIC COMMENTARY DATABASE ---
const COMMENTARY_DB = {
  W: [
    "Oh no, he's hit the wicket! What a disastrous way to go.",
    "Crashed straight into the stumps! He's hit the wicket!",
    "He's dragged it on... hit the wicket! The bowler is delighted.",
    "Clean bowled! The stumps are shattered!",
    "He stepped right back onto his own stumps! Hit wicket!",
    "Absolutely plumb! He misses, the stumps don't. He's gone!"
  ],
  6: [
    "High, handsome, and out of the park! SIX runs!", 
    "That is a monstrous hit into the crowd! Brilliant batting.", 
    "He picked the bones out of that one. Absolutely smashed for six!",
    "It's up in the night sky... and it clears the boundary! Maximum!",
    "What a shot! Stand and deliver, deposited straight into the stands."
  ],
  4: [
    "Glorious drive, racing away to the boundary for four.", 
    "Pierces the gap perfectly! That's a classy boundary.", 
    "One bounce, over the ropes. Four runs to the total.",
    "Shot of a champion! Threaded the needle for a beautiful four.",
    "No fielder is stopping that one. It rockets to the fence!"
  ],
  0: [
    "Solid defense, straight to the fielder. No run.", 
    "Well bowled, gave him absolutely no room there.", 
    "Swings and misses! Beaten by the sheer pace.",
    "A very cautious approach. Dot ball.",
    "The bowler hits the right length. Safely played back."
  ],
  normal: [
    "Pushed softly into the gap, good quick running.", 
    "They'll comfortably get some runs here. Good rotation of strike.",
    "Excellent running between the wickets, keeping the scoreboard ticking.",
    "Tapped away on the leg side, they scamper through for the runs.",
    "Smart cricket. Finding the gaps and accumulating runs."
  ]
};

function GameScreen({ settings, onQuit }) {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  
  const [battingMode, setBattingMode] = useState('defensive');
  const [isSliderRunning, setIsSliderRunning] = useState(true); 
  const [isBowlingAnim, setIsBowlingAnim] = useState(false);
  const [hitTrajectory, setHitTrajectory] = useState(null); 
  const [isSwinging, setIsSwinging] = useState(false);
  const [wicketAnimateOut, setWicketAnimateOut] = useState(false); 
  
  const [outcomeText, setOutcomeText] = useState(null); 
  const [gameOver, setGameOver] = useState(false);
  
  const [commentary, setCommentary] = useState("Welcome to the match! Select your stance and time your shot.");

  // --- AUDIO REFS ---
  const cheerAudio = useRef(new Audio('/cheer.mp3'));
  const booAudio = useRef(new Audio('/boo.mp3'));

  const oversCompleted = Math.floor(balls / 6);
  const ballsInCurrentOver = balls % 6;
  const totalBallsAllowed = settings.overs * 6;

  const handleHitSequence = (result, selectedMode) => {
    setIsSliderRunning(false); 
    setIsBowlingAnim(true);    
    setHitTrajectory(null); 
    setOutcomeText(null); 
    setCommentary("The bowler is running in... here comes the delivery."); 

    setTimeout(() => {
      setIsBowlingAnim(false); 
      setIsSwinging(true); 

      // Trigger Projectile Physics
      if (result === 'W') setHitTrajectory('hit-w');
      else if (result === 6) setHitTrajectory('hit-6');
      else if (result === 4) setHitTrajectory('hit-4');
      else if (result === 0) setHitTrajectory('hit-0');
      else setHitTrajectory('hit-normal'); 

      // --- PLAY AUDIO SOUND EFFECTS ---
      if (result === 'W') {
        booAudio.current.currentTime = 0; 
        booAudio.current.play().catch(e => console.log("Audio play failed:", e));
      } else if (result > 0) {
        cheerAudio.current.currentTime = 0;
        cheerAudio.current.play().catch(e => console.log("Audio play failed:", e));
      }

      let nextRuns = runs;
      let nextWickets = wickets;
      let nextBalls = balls + 1;

      // Trigger Random Commentary
      let commentaryCategory = result;
      if (result === 1 || result === 2 || result === 3) commentaryCategory = 'normal';
      
      const phrases = COMMENTARY_DB[commentaryCategory];
      const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];

      if (result === 'W') {
        nextWickets += 1;
        setWicketAnimateOut(true); 
        setOutcomeText("WICKET!"); // CHANGED THIS FROM "OUT!"
        setCommentary(randomPhrase);
      } else {
        nextRuns += result;
        if (result === 4) setOutcomeText("4!");
        else if (result === 6) setOutcomeText("6!");
        else if (result === 0) setOutcomeText("DOT");
        else setOutcomeText(`${result} RUNS`);
        
        setCommentary(randomPhrase);
      }

      // Updated Timings for faster pacing
      setTimeout(() => {
        setRuns(nextRuns);
        setWickets(nextWickets);
        setBalls(nextBalls);
      }, 300); 

      setTimeout(() => {
        setIsSwinging(false);
        setWicketAnimateOut(false); 
      }, 800);

      const inningsOver = nextWickets >= settings.wickets || nextBalls >= totalBallsAllowed;
      
      if (inningsOver) {
        setTimeout(() => {
          setGameOver(true);
          setCommentary("Match has concluded! What a fantastic display of cricket.");
        }, 1500); 
      } else {
        setTimeout(() => {
          setOutcomeText(null);
          setHitTrajectory(null); 
          setIsSliderRunning(true);
        }, 1500); 
      }
    }, 1000); 
  };

  const handleRestart = () => {
    setRuns(0); setWickets(0); setBalls(0);
    setGameOver(false); 
    setOutcomeText(null);
    setHitTrajectory(null);
    setBattingMode('defensive');
    setIsSliderRunning(true);
    setCommentary("Here we go again! Fresh innings, fresh start.");
  };

  return (
    <div className="game-screen">
      <div className="game-wrapper">
        
        <div className="stadium-bg-container">
          <div className="stadium-scoreboard-display">
            {gameOver ? (
              <div className="innings-over-text">MATCH OVER</div>
            ) : (
              <div className="modern-scoreboard">
                <div className="stat-line">
                  <span className="stat-label">SCORE</span>
                  <span className="stat-number">{runs}</span>
                </div>
                <div className="stat-line">
                  <span className="stat-label">WICKETS</span>
                  <span className="stat-number">{wickets}</span>
                </div>
                <div className="stat-line">
                  <span className="stat-label">OVERS</span>
                  <div className="overs-wrapper">
                    <span className="stat-number">{oversCompleted}.{ballsInCurrentOver}</span>
                    <span className="stat-total">/ {settings.overs}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {outcomeText && (
            <div className="stadium-outcome-display">
              {/* UPDATED CSS CLASS CHECK FOR "HIT WICKET!" */}
              <div className={`outcome-text ${outcomeText === "HIT WICKET!" ? 'out' : ''}`}>
                {outcomeText}
              </div>
            </div>
          )}

          <div className="wicket-position">
            <Wickets isWicketAnimateOut={wicketAnimateOut} />
          </div>
          <div className="batsman-position">
            <Batsman isSwinging={isSwinging} isAggressive={battingMode === 'aggressive'} jerseyColor={settings.jerseyColor} />
          </div>
          <div className={`cricket-ball ${isBowlingAnim ? 'bowling-active' : ''} ${hitTrajectory || ''}`}></div>
        </div>

        <div className="lower-lip">
          
          <div className="commentary-box">
            <span className="commentary-badge">LIVE COMMENTARY</span>
            <p className="commentary-text">"{commentary}"</p>
          </div>

          <div className="controls-box">
            {gameOver ? (
              <div style={{ display: 'flex', gap: '20px', width: '100%', justifyContent: 'center' }}>
                <button className="hit-btn btn-single" onClick={handleRestart} style={{ backgroundColor: '#2ecc71' }}>
                  PLAY AGAIN
                </button>
                <button className="hit-btn btn-single" onClick={onQuit} style={{ backgroundColor: '#e74c3c' }}>
                  MAIN MENU
                </button>
              </div>
            ) : (
              <div className="active-controls-layout">
                <div className="stance-toggle-container">
                  <div className="toggle-buttons">
                    <button 
                      className={battingMode === 'defensive' ? 'active-def' : ''} 
                      onClick={() => isSliderRunning && setBattingMode('defensive')}
                    >
                      DEFENSIVE STANCE
                    </button>
                    <button 
                      className={battingMode === 'aggressive' ? 'active-agg' : ''} 
                      onClick={() => isSliderRunning && setBattingMode('aggressive')}
                    >
                      AGGRESSIVE STANCE
                    </button>
                  </div>
                </div>

                <div className="slider-container-wrapper">
                  <PowerBar 
                    mode={battingMode} 
                    isRunning={isSliderRunning} 
                    onHit={handleHitSequence} 
                  />
                </div>
              </div>
            )}
          </div>

        </div>

      </div> 
    </div>
  );
}

export default GameScreen;