import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage';
import CharacterSelection from './components/CharacterSelection';
import CharacterDetails from './components/CharacterDetails';
import Chatroom from './components/Chatroom';
import UserOnboarding from './components/UserOnboarding';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/onboarding" element={<UserOnboarding />} />
          <Route path="/characters" element={<CharacterSelection />} />
          <Route path="/character/:id" element={<CharacterDetails />} />
          <Route path="/chat/:id" element={<Chatroom />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
