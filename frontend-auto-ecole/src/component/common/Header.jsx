import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'admin':
        return 'Administrateur';
      case 'instructor':
        return 'Instructeur';
      case 'student':
        return 'Étudiant';
      default:
        return role;
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <h1>Auto-École Pro</h1>
          </Link>
        </div>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Accueil</Link></li>
            
            {user && (
              <>
                <li><Link to="/sessions" onClick={() => setIsMenuOpen(false)}>Sessions</Link></li>
                <li><Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Tableau de bord</Link></li>
                <li><Link to="/profile" onClick={() => setIsMenuOpen(false)}>Profil</Link></li>
                
                {/* Menu admin uniquement */}
                {hasRole('admin') && (
                  <li><Link to="/users" onClick={() => setIsMenuOpen(false)}>Gestion utilisateurs</Link></li>
                )}
              </>
            )}
          </ul>
        </nav>

        <div className="auth-buttons">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline">Connexion</Link>
              <Link to="/register" className="btn btn-primary">Inscription</Link>
            </>
          ) : (
            <div className="user-menu">
              <div className="user-info">
                <span className="user-name">{user.firstName} {user.lastName}</span>
                <span className="user-role">{getRoleLabel(user.role)}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline">Déconnexion</button>
            </div>
          )}
        </div>

        <button className="mobile-menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
