import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';
import EstudiantesPage from '../pages/EstudiantesPage';
import MateriasPage from '../pages/MateriasPage';
import MatriculasPage from '../pages/MatriculasPage';

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('login');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (isAuthenticated) {
        switch (hash) {
          case 'estudiantes':
            setCurrentView('estudiantes');
            break;
          case 'materias':
            setCurrentView('materias');
            break;
          case 'matriculas':
            setCurrentView('matriculas');
            break;
          default:
            setCurrentView('estudiantes');
        }
      } else {
        setCurrentView('login');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'estudiantes':
        return <EstudiantesPage />;
      case 'materias':
        return <MateriasPage />;
      case 'matriculas':
        return <MatriculasPage />;
      default:
        return <EstudiantesPage />;
    }
  };

  return renderView();
};

export default AppRoutes;
