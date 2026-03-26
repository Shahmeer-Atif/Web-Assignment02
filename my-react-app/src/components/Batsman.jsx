import React from 'react';
import './Batsman.css';

function Batsman({ isSwinging, isAggressive, jerseyColor }) {
  return (
    <div 
      className={`batsman-container ${isSwinging ? 'swinging' : ''} ${isAggressive ? 'aggressive' : ''}`}
      style={{ '--team-color': jerseyColor || '#0860c4' }}
    >
      <div className="head"><div className="visor"></div></div>
      <div className="torso">
        <div className="left-leg-upper"><div className="left-leg-lower"></div></div>
        <div className="right-leg-upper"><div className="right-leg-lower"></div></div>
        <div className="left-arm-upper"><div className="left-arm-lower"></div></div>
        <div className="right-arm-upper">
          <div className="right-arm-lower"><div className="bat"></div></div>
        </div>
      </div>
    </div>
  );
}
export default Batsman;