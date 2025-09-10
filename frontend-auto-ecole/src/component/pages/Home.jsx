import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { user, hasRole } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Apprenez à conduire avec confiance</h1>
            <p>Formation professionnelle de conduite avec des instructeurs expérimentés et des méthodes modernes</p>
            <div className="hero-buttons">
              {!user ? (
                <>
                  <Link to="/register" className="btn btn-primary">Créer un compte</Link>
                  <Link to="/login" className="btn btn-secondary">J'ai déjà un compte</Link>
                </>
              ) : (
                <>
                  {hasRole('student') && (
                    <Link to="/dashboard" className="btn btn-primary">Mon Tableau de bord</Link>
                  )}
                  {hasRole('instructor') && (
                    <Link to="/dashboard" className="btn btn-primary">Mes Sessions</Link>
                  )}
                  {hasRole('admin') && (
                    <Link to="/dashboard" className="btn btn-primary">Administration</Link>
                  )}
                  <Link to="/sessions" className="btn btn-secondary">Voir nos sessions</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2>Nos Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚗</div>
              <h3>Permis B - Voiture</h3>
              <p>Formation complète pour l'obtention du permis de conduire voiture</p>
              <p className="service-price">À partir de 800 دينار تونسي</p>
              {!user ? (
                <Link to="/register" className="btn btn-outline">En savoir plus</Link>
              ) : (
                <Link to="/sessions" className="btn btn-outline">Réserver une session</Link>
              )}
            </div>
            <div className="service-card">
              <div className="service-icon">🏍️</div>
              <h3>Permis A - Moto</h3>
              <p>Formation pour le permis moto avec pratique sur circuit</p>
              <p className="service-price">À partir de 600 دينار تونسي</p>
              {!user ? (
                <Link to="/register" className="btn btn-outline">En savoir plus</Link>
              ) : (
                <Link to="/sessions" className="btn btn-outline">Réserver une session</Link>
              )}
            </div>
            <div className="service-card">
              <div className="service-icon">📚</div>
              <h3>Code de la route</h3>
              <p>Préparation théorique avec simulateurs et cours en ligne</p>
              <p className="service-price">À partir de 300 دينار تونسي</p>
              {!user ? (
                <Link to="/register" className="btn btn-outline">En savoir plus</Link>
              ) : (
                <Link to="/sessions" className="btn btn-outline">Réserver une session</Link>
              )}
            </div>
            <div className="service-card">
              <div className="service-icon">🔄</div>
              <h3>Recyclage</h3>
              <p>Formation continue et perfectionnement pour conducteurs expérimentés</p>
              <p className="service-price">À partir de 400 دينار تونسي</p>
              {!user ? (
                <Link to="/register" className="btn btn-outline">En savoir plus</Link>
              ) : (
                <Link to="/sessions" className="btn btn-outline">Réserver une session</Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Élèves formés</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Taux de réussite</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Années d'expérience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15</div>
              <div className="stat-label">Instructeurs certifiés</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-us">
        <div className="container">
          <h2>Pourquoi nous choisir ?</h2>
          <div className="why-us-grid">
            <div className="why-us-item">
              <div className="why-us-icon">👨‍🏫</div>
              <h3>Instructeurs expérimentés</h3>
              <p>Nos moniteurs ont plus de 10 ans d'expérience et sont certifiés par l'État</p>
            </div>
            <div className="why-us-item">
              <div className="why-us-icon">🚗</div>
              <h3>Véhicules modernes</h3>
              <p>Flotte de véhicules récents et bien entretenus pour un apprentissage optimal</p>
            </div>
            <div className="why-us-item">
              <div className="why-us-icon">📱</div>
              <h3>Suivi en ligne</h3>
              <p>Accédez à votre progression et planifiez vos sessions depuis votre espace personnel</p>
            </div>
            <div className="why-us-item">
              <div className="why-us-icon">💰</div>
              <h3>Prix compétitifs</h3>
              <p>Tarifs transparents sans frais cachés et possibilité de paiement en plusieurs fois</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à commencer votre formation ?</h2>
            <p>Rejoignez des centaines d'élèves qui ont déjà obtenu leur permis avec nous</p>
            {!user ? (
              <Link to="/register" className="btn btn-primary btn-large">Inscription gratuite</Link>
            ) : (
              <Link to="/dashboard" className="btn btn-primary btn-large">Accéder à mon espace</Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
