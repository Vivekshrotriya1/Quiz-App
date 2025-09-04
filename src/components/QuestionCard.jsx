import React from 'react';

export default function QuestionCard({q, selected, onSelect, locked}){
  return (
    <div className="card question" role="group" aria-label={"Question "+q.id}>
      <div>
        <div className="small">Difficulty: {q.difficulty}</div>
        <h3 className="question-text" dangerouslySetInnerHTML={{ __html: q.question }}/>
      </div>
      <div className="options" aria-live="polite">
        {q.options.map((opt, idx) => {
          const isSel = selected === opt;
          return (
            <button
              key={idx}
              className={"option "+(isSel ? "selected" : "")}
              onClick={() => !locked && onSelect(opt)}
              dangerouslySetInnerHTML={{__html: opt}}
              aria-pressed={isSel}
            />
          );
        })}
      </div>
    </div>
  );
}
