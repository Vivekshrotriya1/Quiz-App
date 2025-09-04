import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Results from './components/Results';

export default function App(){
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/"><img src="/assets/logo.png" alt="logo" className="logo" /></Link>
        <h1>Quiz App</h1>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/quiz" element={<Quiz/>} />
          <Route path="/results" element={<Results/>} />
        </Routes>
      </main>
    </div>
  );
}
