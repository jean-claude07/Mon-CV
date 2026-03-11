// src/contexts/AppContext.js
import { createContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export const AppContext = createContext();

const initialData = {
  personalInfo: {
    name: 'Jean Dupont',
    title: 'Développeur Full-Stack',
    email: 'jean.dupont@email.com',
    phone: '01 23 45 67 89',
    location: 'Paris, France',
    linkedin: 'linkedin.com/in/jeandupont',
    avatar: '',
  },
  experience: [
    {
      id: Date.now(), // Très important pour l'édition/suppression dans Experience.js
      company: 'Tech Solutions Inc.',
      title: 'Développeur Senior', // 'role' renommé en 'title' pour la cohérence avec Experience.js
      startDate: '2022-01', // Format YYYY-MM pour l'input type="month"
      endDate: '', // Laissez vide si c'est le poste actuel
      isCurrent: true, // Champ pour indiquer si c'est le poste actuel
      description: 'Développement et maintenance d\'applications web en utilisant React, Node.js, et PostgreSQL. Gestion de projets, mentorat d\'équipes juniors, optimisation des performances applicatives.',
      location: 'Paris, France', // Ajouté le champ location
    },
  ],
  education: [
    {
      id: Date.now(), // Ajout d'un ID unique pour permettre l'édition/suppression
      institution: 'Université de Paris',
      degree: 'Master en Informatique',
      fieldOfStudy: 'Développement Logiciel', // Ajout du champ pour la spécialisation
      location: 'Paris, France', // Ajout du champ location
      startDate: '2018-09', // Format AAAA-MM pour l'input type="month"
      endDate: '2020-06',   // Format AAAA-MM
      isCurrent: false,     // Ajout du champ pour indiquer si la formation est en cours
      description: 'Cours avancés en algorithmes, bases de données, et programmation orientée objet. Projet de fin d\'études sur une application web full-stack.',
    },
  ],
  skills: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'SQL', 'Git'],
  languages: [
    { name: 'Français', level: 'Natif' },
    { name: 'Anglais', level: 'Courant' },
    { name: 'Malagasy', level: 'Natif' },
  ],
  interests: ['Lecture', 'Voyages', 'Cuisine'],
};

export const AppProvider = ({ children }) => {
  const [formData, setFormData] = useLocalStorage('cv-data', initialData);
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [template, setTemplate] = useLocalStorage('template', 'modern');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const value = {
    formData,
    setFormData,
    theme,
    setTheme,
    template,
    setTemplate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};