import React from 'react';
import './Wickets.css';

function Wickets({ isWicketAnimateOut }) {
  return (
    <div className={`wicket-container ${isWicketAnimateOut ? 'falling' : ''}`}>
      <div className="stump left-stump"></div>
      <div className="stump middle-stump"></div>
      <div className="stump right-stump"></div>
      <div className="bail top-bail left-bail"></div>
      <div className="bail top-bail right-bail"></div>
    </div>
  );
}
export default Wickets;