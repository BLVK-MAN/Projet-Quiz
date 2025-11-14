const questions = [
  {
    question: 'Quel hook React permet de gérer l’état local dans un composant fonctionnel ?',
    options: ['useState', 'useEffect', 'useContext', 'useMemo'],
    answer: 'useState',
  },
  {
    question: 'Quel attribut React remplace "class" pour définir une classe CSS ?',
    options: ['class', 'className', 'cssClass', 'styleClass'],
    answer: 'className',
  },
  {
    question: 'Quelle méthode permet de créer un contexte partagé entre composants ?',
    options: ['createContext', 'useReducer', 'useDeferredValue', 'forwardRef'],
    answer: 'createContext',
  },
  {
    question: 'Quel hook est utilisé pour exécuter un effet secondaire après un rendu ?',
    options: ['useState', 'useEffect', 'useCallback', 'useLayoutEffect'],
    answer: 'useEffect',
  },
  {
    question: 'Quelle bibliothèque est souvent utilisée avec React pour la gestion de la navigation ?',
    options: ['React Router', 'Redux Toolkit', 'Axios', 'Jest'],
    answer: 'React Router',
  },
  {
    question: 'Comment s’appelle la fonction qui retourne du JSX dans un composant fonctionnel ?',
    options: ['render()', 'return()', 'createElement()', 'componentDidMount()'],
    answer: 'return()',
  },
  {
    question: 'Quel hook mémoïse une fonction pour éviter les recréations inutiles ?',
    options: ['useMemo', 'useCallback', 'useId', 'useTransition'],
    answer: 'useCallback',
  },
  {
    question: 'Dans React, que représente le terme "props" ?',
    options: [
      'Les propriétés passées à un composant',
      'Les données stockées sur le serveur',
      'Les événements DOM natifs',
      'Les fonctions de cycle de vie',
    ],
    answer: 'Les propriétés passées à un composant',
  },
  {
    question: 'React est un________',
    options: ['Bibliothèque Javascript', 'Framework Javascript', 'Les deux A et B sont vrais.', 'Aucun de ces choix'],
    answer: 'Bibliothèque Javascript',
  },
  {
    question: 'ReactJS utilise _____ pour augmenter les performances',
    options: ['DOM virtuel', 'DOM reel', 'Les deux A et B sont vrais.', 'Aucun de ces choix'],
    answer: 'DOM virtuel',
  },
];

export default questions;