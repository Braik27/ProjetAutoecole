import React from 'react';
import { Link } from 'react-router-dom';
import './Unauthorized.css';

const Unauthorized = () => {
  return (
    <div className="unauthorized-page">
      <div className="container">
        <div className="unauthorized-content">
          <div className="unauthorized-icon">🚫</div>
          <h1>Accès non autorisé</h1>
          <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
          <p>Veuillez contacter votre administrateur si vous pensez qu'il s'agit d'une erreur.</p>
          
          <div className="unauthorized-actions">
            <Link to="/" className="btn btn-primary">
              Retour à l'accueil
            </Link>
            <Link to="/dashboard" className="btn btn-outline">
              Mon tableau de bord
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
