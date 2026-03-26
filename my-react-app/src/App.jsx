import React, { useState } from 'react';
import MenuScreen from './components/MenuScreen';
import GameScreen from './components/GameScreen';
import './App.css'; // Add a CSS reset here if needed (e.g., body { margin: 0; })

function App() {
  const [currentScreen, setCurrentScreen] = useState('menu'); // 'menu' or 'game'
  const [matchSettings, setMatchSettings] = useState(null);

  // Triggered by the MenuScreen's "Start Match" button
  const startGame = (settings) => {
    setMatchSettings(settings);
    setCurrentScreen('game');
  };

  // Triggered if the user wants to quit from the GameScreen
  const quitToMenu = () => {
    setCurrentScreen('menu');
    setMatchSettings(null);
  };

  return (
    <div className="App">
      {currentScreen === 'menu' && (
        <MenuScreen onStartGame={startGame} />
      )}
      
      {currentScreen === 'game' && matchSettings && (
        <GameScreen 
          settings={matchSettings} 
          onQuit={quitToMenu} 
        />
      )}
    </div>
  );
}

export default App;