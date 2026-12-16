import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import GamePage from './GamePage';
import GameplayPage from './GameplayPage';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/game" element={<GamePage />} />
      <Route path="/gameplay" element={<GameplayPage/>}/>
      
    </Routes>
  </HashRouter>
);
