import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="card">
      <h2>Welcome to the Quiz App</h2>
      <p className="small">Test your knowledge with 10 questions.<br></br><br></br> Timer: 30s per question.<br></br><br></br> Your score and detailed results will be shown at the end.</p>
      <div className="home-cta">
        <div>
          <p className="small">High score: <strong>{localStorage.getItem('highScore') || 0}</strong></p>
        </div>
        <div>
          <Link to="/quiz"><button className="btn">Start Quiz</button></Link>
        </div>
      </div>
    </div>
  );
}
