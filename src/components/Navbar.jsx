import { NavLink } from 'react-router-dom';
import '../Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <h1>React Quiz App</h1>
        <p>Testez vos connaissances en développement web.</p>
      </div>
      <nav className="navbar__links">
        <NavLink to="/">
          Accueil
        </NavLink>
        <NavLink to="/quiz" >
          Quiz
        </NavLink>
        <NavLink to="/resultats" >
          Résultat
        </NavLink>
      </nav>
    </header>
  );
}