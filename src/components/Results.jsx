import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';

export default function Results(){
  const navigate = useNavigate();
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [difficulty, setDifficulty] = useState("easy");

  useEffect(()=> {
    const stored = JSON.parse(localStorage.getItem('lastAnswers') || '[]');
    setAnswers(stored);

    const s = stored.filter(a=>a.correctFlag).length;
    setScore(s);

    const prevHigh = parseInt(localStorage.getItem('highScore') || '0',10);
    if(s > prevHigh) localStorage.setItem('highScore', String(s));

    const diff = localStorage.getItem('selectedDifficulty') || "easy";
    setDifficulty(diff);
  },[]);

  const restart = () => {
    localStorage.removeItem('lastAnswers');
    navigate('/quiz', {replace:true});
    setTimeout(()=> window.location.reload(), 100);
  };

  const percentage = answers.length ? Math.round((score / answers.length) * 100) : 0;

  return (
    <div className="card">
      <h2>Results</h2>
      <p className="small">
        Difficulty: <strong>{difficulty.toUpperCase()}</strong>
      </p>
      <p className="small">
        You scored <strong>{score}</strong> / {answers.length}
        {" "}({percentage}%)
      </p>

      <div style={{marginTop:12}}>
        {answers.map((a, idx) => (
          <div key={idx} className="result-row">
            <div style={{flex:1}}>
              <div dangerouslySetInnerHTML={{__html: a.question}} />
              <div className="small">
                Your answer:{" "}
                <span className={a.correctFlag ? 'correct' : 'incorrect'}>
                  {String(a.selected) || "No Answer"}
                </span>
              </div>
            </div>
            <div style={{minWidth:160, textAlign:'right'}}>
              <div className="small">Correct: <strong>{a.correct}</strong></div>
              {a.timedOut && (<div className="small" style={{color:"orange"}}>Timed out</div>)}
            </div>
          </div>
        ))}
      </div>

      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className="btn" onClick={restart}>Restart Quiz</button>
        <button className="btn" onClick={() => navigate('/')}>Home</button>
      </div>
    </div>
  );
}
