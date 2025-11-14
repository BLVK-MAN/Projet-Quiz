import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const getFeedbackMessage = (scoreRatio) => {
  if (scoreRatio === 1) {
    return 'Excellent ! Vous maîtrisez parfaitement le sujet.';
  }

  if (scoreRatio >= 0.7) {
    return 'Bravo ! Vous êtes sur la bonne voie.';
  }

  if (scoreRatio >= 0.4) {
    return 'Pas mal ! Encore un petit effort pour progresser.';
  }

  return 'Peut mieux faire… Continuez à vous entraîner !';
};

const Resultats = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const score = state?.score;
  const total = state?.total;

  useEffect(() => {
    if (score === undefined || total === undefined) {
      navigate('/', { replace: true });
    }
  }, [score, total, navigate]);

  if (score === undefined || total === undefined) {
    return null;
  }

  const scoreRatio = total > 0 ? score / total : 0;
  const message = getFeedbackMessage(scoreRatio);

  return (
    <section className="page result-page">
      <div className="result-card">
        <h2>Résultat du quiz</h2>
        <p className="result-card__score">
          <strong>{score}</strong> bonne(s) réponse(s) sur <strong>{total}</strong>
        </p>
        <p className="result-card__message">{message}</p>
        <button type="button" className="primary-button" onClick={() => navigate('/quiz')}>
          Rejouer
        </button>
      </div>
    </section>
  );
};

export default Resultats;
