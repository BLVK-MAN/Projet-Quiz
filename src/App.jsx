import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/home.jsx';
import Quiz from './pages/quiz.jsx';
import Resultats from './pages/resultats.jsx';
import './App.css';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/resultats" element={<Resultats />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
