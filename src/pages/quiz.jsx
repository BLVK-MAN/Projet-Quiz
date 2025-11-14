import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import questions from '../data/questions.js';
import QuestionCard from '../components/QuestionCard.jsx';

const FEEDBACK_DELAY = 500;

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const feedbackTimeoutRef = useRef(null);

  const currentQuestion = useMemo(
    () => questions[currentQuestionIndex] ?? null,
    [currentQuestionIndex],
  );

  useEffect(() => () => {
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
    }
  }, []);

  useEffect(() => {
    if (!currentQuestion) {
      return;
    }

    const shuffledOptions = [...currentQuestion.options].sort(() => Math.random() - 0.5);
    setOptions(shuffledOptions);
  }, [currentQuestion]);

  if (!currentQuestion) {
    return (
      <section className="page quiz-page">
        <div className="quiz-page__empty">
          <p>Oups ! Aucune question disponible pour le moment.</p>
        </div>
      </section>
    );
  }

  const goToNextStep = (nextScore) => {
    const nextQuestionIndex = currentQuestionIndex + 1;

    if (nextQuestionIndex < questions.length) {
      setSelectedOption(null);
      setIsLocked(false);
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      navigate('/resultats', {
        state: {
          score: nextScore,
          total: questions.length,
        },
        replace: true,
      });
    }
  };

  const handleAnswer = (option) => {
    if (isLocked) {
      return;
    }

    const isCorrect = option === currentQuestion.answer;
    const nextScore = isCorrect ? score + 1 : score;

    setSelectedOption(option);
    setIsLocked(true);
    setScore(nextScore);

    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
    }

    feedbackTimeoutRef.current = setTimeout(() => {
      goToNextStep(nextScore);
    }, FEEDBACK_DELAY);
  };

  return (
    <section className="page quiz-page">
      <QuestionCard
        question={currentQuestion.question}
        options={options}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        onSelect={handleAnswer}
        selectedOption={selectedOption}
        correctOption={currentQuestion.answer}
        isLocked={isLocked}
      />
    </section>
  );
};

export default Quiz;
