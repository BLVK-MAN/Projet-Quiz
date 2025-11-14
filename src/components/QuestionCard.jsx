import './QuestionCard.css';

export default function QuestionCard({
  question,
  options,
  questionNumber,
  totalQuestions,
  onSelect,
  selectedOption,
  correctOption,
  isLocked,
}) {
  const getOptionClassName = (option) => {
    let className = 'question-card__option';

    if (!isLocked) {
      return className;
    }

    if (option === correctOption) {
      return `${className} question-card__option--correct`;
    }

    if (option === selectedOption) {
      return `${className} question-card__option--incorrect`;
    }

    return `${className} question-card__option--faded`;
  };

  return (
    <section className="question-card">
      <header className="question-card__header">
        <span className="question-card__progress">
          Question {questionNumber} / {totalQuestions}
        </span>
        <h2>{question}</h2>
      </header>
      <div className="question-card__options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={getOptionClassName(option)}
            onClick={() => onSelect(option)}
            disabled={isLocked}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}

