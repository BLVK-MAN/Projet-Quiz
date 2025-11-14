import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="page home-page">
      <div className="home-page__content">
        <h2>Bienvenue sur la React Quiz App</h2>
        <p>
          Mesurez vos connaissances en développement web avec une série de questions à choix
          multiples pensées pour les apprenants TechEdu. Parez-vous pour le défi ?
        </p>
        <button type="button" className="primary-button" onClick={() => navigate('/quiz')}>
          Commencer le quiz
        </button>
      </div>
      <div className="home-page__info">
        <h3>Comment ça marche ?</h3>
        <ul>
          <li>Répondez à une question à la fois.</li>
          <li>Découvrez votre score final instantanément.</li>
          <li>Rejouez autant de fois que vous voulez pour progresser.</li>
        </ul>
      </div>
    </section>
  );
};

export default Home;