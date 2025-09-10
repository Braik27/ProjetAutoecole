import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner';
import './Auth.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Veuillez saisir votre adresse email');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Veuillez saisir une adresse email valide');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful password reset request
      console.log('Password reset requested for:', email);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Password reset error:', error);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Envoi en cours..." />;
  }

  if (isSubmitted) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Email envoyé !</h1>
            <p>Vérifiez votre boîte de réception</p>
          </div>
          
          <div className="success-message">
            <div className="success-icon">✅</div>
            <p>
              Nous avons envoyé un lien de réinitialisation à <strong>{email}</strong>
            </p>
            <p>
              Cliquez sur le lien dans l'email pour créer un nouveau mot de passe.
            </p>
          </div>

          <div className="auth-links">
            <div className="signup-link">
              <span>Vous n'avez pas reçu l'email ?</span>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="link-button"
              >
                Réessayer
              </button>
            </div>
            <div className="signup-link">
              <span>Retour à la</span>
              <Link to="/login">connexion</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Mot de passe oublié</h1>
          <p>Entrez votre email pour recevoir un lien de réinitialisation</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              className={error ? 'error' : ''}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-full">
              Envoyer le lien de réinitialisation
            </button>
          </div>
        </form>

        <div className="auth-links">
          <div className="signup-link">
            <span>Retour à la</span>
            <Link to="/login">connexion</Link>
          </div>
          <div className="signup-link">
            <span>Pas encore de compte ?</span>
            <Link to="/register">S'inscrire</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
