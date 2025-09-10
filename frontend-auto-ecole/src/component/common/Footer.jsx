import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Auto-École Pro</h3>
            <p>Votre partenaire de confiance pour l'apprentissage de la conduite. Formation professionnelle et accompagnement personnalisé.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="WhatsApp">💬</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Nos Services</h4>
            <ul>
              <li><Link to="/sessions">Permis B - Voiture</Link></li>
              <li><Link to="/sessions">Permis A - Moto</Link></li>
              <li><Link to="/sessions">Code de la route</Link></li>
              <li><Link to="/sessions">Recyclage</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <div className="contact-info">
              <p>📧 contact@autoecolepro.tn</p>
              <p>📱 +216 71 234 567</p>
              <p>📍 123 Avenue Habib Bourguiba, Tunis 1001</p>
            </div>
          </div>

          <div className="footer-section">
            <h4>Horaires</h4>
            <div className="hours">
              <p><strong>Lundi - Vendredi:</strong> 8h00 - 19h00</p>
              <p><strong>Samedi:</strong> 8h00 - 17h00</p>
              <p><strong>Dimanche:</strong> Fermé</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Auto-École Pro. Tous droits réservés.</p>
            <div className="footer-links">
              <Link to="/privacy">Politique de confidentialité</Link>
              <Link to="/terms">Conditions d'utilisation</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
