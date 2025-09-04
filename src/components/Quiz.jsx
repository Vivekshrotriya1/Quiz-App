import React, {useEffect, useState, useRef} from 'react';
import QuestionCard from './QuestionCard';
import { useNavigate } from 'react-router-dom';
import questionsData from '../data/questions.json';

export default function Quiz(){
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef(null);

  useEffect(()=> {
    // shuffle and pick first 10 (or all if fewer)
    let arr = [...questionsData];
    for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]];}
    arr = arr.slice(0,10);
    setQuestions(arr);
  },[]);

  useEffect(()=> {
    // reset selection & timer when index/questions change
    setSelected(null);
    setLocked(false);
    setTimeLeft(30);
    if(timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(()=> {
      setTimeLeft(t => {
        if(t<=1){
          // auto lock and move on after recording no selection
          handleLockAndNext(null, true);
          return 30;
        }
        return t-1;
      })
    },1000);
    return ()=> clearInterval(timerRef.current);
    // eslint-disable-next-line
  },[index, questions]);

  const handleSelect = (opt) => {
    setSelected(opt);
  };

  const handleLockAndNext = (opt = null, timedOut=false) => {
    if(locked) return;
    const pick = opt===null ? selected : opt;
    const currentQ = questions[index];
    const isCorrect = pick === currentQ.answer;
    const payload = {
      qid: currentQ.id,
      question: currentQ.question,
      correct: currentQ.answer,
      selected: pick,
      correctFlag: isCorrect,
      timedOut
    };
    setAnswers(a => [...a, payload]);
    setLocked(true);
    // short delay to show selection then move
    setTimeout(()=> {
      if(index+1 < questions.length){
        setIndex(i => i+1);
      } else {
        // finished
        localStorage.setItem('lastAnswers', JSON.stringify([...answers, payload]));
        navigate('/results');
      }
    }, 400);
  };

  const handlePrev = ()=> {
    if(index===0) return;
    // go back — only for navigation purposes (answers recorded remain)
    setIndex(i => i-1);
  };

  const progress = questions.length ? Math.round((index / questions.length) * 100) : 0;

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
        <div className="small">Question {index+1} of {questions.length}</div>
        <div className="small">Score: {answers.filter(a=>a.correctFlag).length}</div>
      </div>

      <div className="progress" aria-hidden>
        <i style={{width: `${progress}%`}} />
      </div>

      {questions.length===0 ? <p>Loading questions…</p> :
        <>
          <div style={{marginTop:12}}>
            <div className="timer small">
              <div>Time left:</div>
              <div className="timer-bar" aria-hidden>
                <b style={{width: `${(timeLeft/30)*100}%`}} />
              </div>
              <div style={{minWidth:48,textAlign:'right'}}>{timeLeft}s</div>
            </div>
          </div>

          <QuestionCard q={questions[index]} selected={selected} onSelect={handleSelect} locked={locked} />

          <div style={{display:'flex',gap:8,marginTop:12,justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <button className="btn" onClick={handlePrev} disabled={index===0}>Previous</button>
            </div>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" onClick={() => handleLockAndNext()} disabled={locked || (!selected)}>Next</button>
              <button className="btn" onClick={() => {
                // Finish early: lock current and navigate to results (records current selection)
                handleLockAndNext();
                // will navigate when last question processed
                setTimeout(()=> {
                  // if not last we still want to compute results: store current answers and move to results
                  localStorage.setItem('lastAnswers', JSON.stringify(JSON.parse(localStorage.getItem('lastAnswers')||'[]')));
                },600);
              }}>Submit</button>
            </div>
          </div>
        </>
      }
    </div>
  );
}
