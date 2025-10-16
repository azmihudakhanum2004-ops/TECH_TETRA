// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EcoProvider } from './context/EcoContext';
import Navbar from './components/Layout/Navbar';
import Dashboard from './pages/Dashboard';
import Lessons from './pages/Lessons';
import Challenges from './pages/Challenges';
import Leaderboard from './pages/Leaderboard';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';

function App() {
  return (
    <EcoProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </EcoProvider>
  );
}

export default App;
