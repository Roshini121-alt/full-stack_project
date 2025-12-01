import React, { useState, useEffect } from 'react';
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MCQPlayer = ({ quizData, lessonId, onQuizAttempt, isAlreadyCompleted }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isAlreadyCompleted) {
      setSubmitted(true);
    } else {
      setSelectedOption(null);
      setSubmitted(false);
    }
  }, [quizData, isAlreadyCompleted]);

  const handleSubmit = () => {
    if (selectedOption === null) {
      toast.error('Please select an answer.');
      return;
    }

    setSubmitted(true);
    const isCorrect = selectedOption === quizData.correctAnswer;
    
    if (isCorrect) {
      toast.success('Correct!');
    } else {
      toast.error('Incorrect. The correct answer is highlighted.');
    }
    
    onQuizAttempt(lessonId, isCorrect);
  };

  const getOptionClasses = (option) => {
    if (isAlreadyCompleted) {
      if (option === quizData.correctAnswer) return 'bg-success-subtle border-success';
      return 'border-secondary';
    }

    if (!submitted) return 'btn-outline-secondary';

    if (option === quizData.correctAnswer) return 'bg-success-subtle border-success';
    if (option === selectedOption) return 'bg-danger-subtle border-danger';

    return 'border-secondary';
  };

  return (
    <div className="container p-3">

      <h3 className="fs-4 fw-semibold mb-4">{quizData.question}</h3>

      <div className="d-flex flex-column gap-3">
        {quizData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => !submitted && setSelectedOption(option)}
            disabled={submitted || isAlreadyCompleted}
            className={`
              btn text-start p-3 border rounded
              ${selectedOption === option && !submitted ? 'border-primary shadow-sm' : ''}
              ${getOptionClasses(option)}
            `}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-4 text-end">
        {!submitted && !isAlreadyCompleted ? (
          <button 
            onClick={handleSubmit} 
            className="btn btn-primary fw-bold px-4 py-2"
          >
            Submit Answer
          </button>
        ) : (
          <p className="small fw-semibold text-secondary bg-light p-3 rounded d-inline-block">
            You have already attempted this quiz.
          </p>
        )}
      </div>

    </div>
  );
};

export default MCQPlayer;
