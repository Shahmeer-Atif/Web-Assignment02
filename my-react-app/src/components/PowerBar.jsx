import React, { useState, useEffect, useRef } from 'react';
import { PROBABILITIES } from '../constants/gameRules';
import './PowerBar.css';

// Helper function to dynamically shuffle the segments
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function PowerBar({ mode, isRunning, onHit }) {
  const [sliderPos, setSliderPos] = useState(0); 
  const [direction, setDirection] = useState(1); 
  const [activeProbs, setActiveProbs] = useState([]); // Store the shuffled array
  const requestRef = useRef();

  // Every time the ball runs or the stance changes, shuffle the segments!
  useEffect(() => {
    if (isRunning) {
      setActiveProbs(shuffleArray(PROBABILITIES[mode]));
    } else if (activeProbs.length === 0) {
      setActiveProbs(PROBABILITIES[mode]);
    }
  }, [mode, isRunning]);

  // Calculate the exact cumulative boundaries (0.40, 0.50, 0.60, etc.) for the tick marks
  let cumulative = 0;
  const ticks = activeProbs.map(seg => {
    cumulative += seg.prob;
    return cumulative;
  });

  const animateSlider = () => {
    setSliderPos((prevPos) => {
      let nextPos = prevPos + direction * 1.5; // Adjust speed here if needed
      if (nextPos >= 100) { nextPos = 100; setDirection(-1); } 
      else if (nextPos <= 0) { nextPos = 0; setDirection(1); }
      return nextPos;
    });
    requestRef.current = requestAnimationFrame(animateSlider);
  };

  useEffect(() => {
    if (isRunning) requestRef.current = requestAnimationFrame(animateSlider);
    else cancelAnimationFrame(requestRef.current);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isRunning, direction]);

  const handleHitClick = () => {
    if (!isRunning) return;
    cancelAnimationFrame(requestRef.current);
    
    // Assignment Logic: Slider position maps EXACTLY to the probability segments
    let accumulatedProb = 0;
    let finalOutcome = null;
    const decimalPos = sliderPos / 100; // Converts 0-100% to 0.00-1.00

    for (let segment of activeProbs) {
      accumulatedProb += segment.prob;
      if (decimalPos <= accumulatedProb) {
        finalOutcome = segment.outcome;
        break;
      }
    }
    onHit(finalOutcome, mode);
  };

  return (
    <div className="power-bar-wrapper">
      <div className="power-bar-container">
        {activeProbs.map((segment, index) => (
          <div 
            key={index} 
            className="power-segment" 
            style={{ width: `${segment.prob * 100}%`, backgroundColor: segment.color }}
          >
            {/* Only show the label if the segment is wide enough to fit it */ }
            {segment.prob > 0.03 && segment.label}
          </div>
        ))}
        {/* The Moving Slider */}
        <div className="power-slider" style={{ left: `${sliderPos}%` }} />
      </div>

      <div className="ticks-container">
        <div className="tick" style={{ left: '0%' }}>0</div>
        {ticks.map((tickVal, index) => (
          <div key={index} className="tick" style={{ left: `${tickVal * 100}%` }}>
            {tickVal.toFixed(2)}
          </div>
        ))}
      </div>

      <div className="controls">
        <button className="hit-btn btn-single" onClick={handleHitClick} disabled={!isRunning}>
          HIT SHOT
        </button>
      </div>
    </div>
  );
}

export default PowerBar;