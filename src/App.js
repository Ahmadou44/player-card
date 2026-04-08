// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './PlayersList';

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: 'center', marginTop: '30px', color: '#2c3e50' }}>
        Tableau de Bord des Joueurs
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;