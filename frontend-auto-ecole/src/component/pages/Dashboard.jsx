import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Simulated user data
  const user = {
    name: 'Mohamed Ramzy',
    email: 'mohamed.ramzy@email.com',
    progress: 65,
    sessionsCompleted: 12,
    totalSessions: 20
  };

  // Simulated upcoming sessions
  const upcomingSessions = [
    {
      id: 1,
      date: '2024-01-15',
      time: '14:00',
      type: 'Conduite en ville',
      instructor: 'Thaher Ben Ali',
      location: 'Centre-ville de Tunis',
      duration: '1h30'
    },
    {
      id: 2,
      date: '2024-01-17',
      time: '10:00',
      type: 'Code de la route',
      instructor: 'Fatma Mansouri',
      location: 'Salle de cours',
      duration: '2h00'
    }
  ];

  // Simulated recent activity
  const recentActivity = [
    {
      id: 1,
      type: 'Session terminée',
      description: 'Conduite sur autoroute - Excellent progrès',
      date: '2024-01-10',
      time: '16:30'
    },
    {
      id: 2,
      type: 'Examen réussi',
      description: 'Code de la route - Score: 35/40',
      date: '2024-01-08',
      time: '14:00'
    }
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Tableau de bord</h1>
          <p>Bienvenue, {user.name} ! Voici un aperçu de votre progression.</p>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => handleTabChange('overview')}
          >
            Aperçu
          </button>
          <button
            className={`tab-button ${activeTab === 'sessions' ? 'active' : ''}`}
            onClick={() => handleTabChange('sessions')}
          >
            Sessions
          </button>
          <button
            className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => handleTabChange('progress')}
          >
            Progression
          </button>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-info">
                    <h3>Progression globale</h3>
                    <div className="stat-value">{user.progress}%</div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${user.progress}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-info">
                    <h3>Sessions complétées</h3>
                    <div className="stat-value">{user.sessionsCompleted}/{user.totalSessions}</div>
                    <p>Sessions restantes: {user.totalSessions - user.sessionsCompleted}</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">📅</div>
                  <div className="stat-info">
                    <h3>Prochaine session</h3>
                    <div className="stat-value">15 Jan</div>
                    <p>Conduite en ville</p>
                  </div>
                </div>
              </div>

              <div className="quick-actions">
                <h3>Actions rapides</h3>
                <div className="action-buttons">
                  <Link to="/sessions" className="btn btn-primary">Planifier une session</Link>
                  <Link to="/profile" className="btn btn-outline">Modifier le profil</Link>
                  <button className="btn btn-outline">Contacter l'instructeur</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sessions' && (
            <div className="sessions-tab">
              <div className="sessions-header">
                <h3>Prochaines sessions</h3>
                <Link to="/sessions" className="btn btn-outline">Voir toutes</Link>
              </div>

              <div className="sessions-list">
                {upcomingSessions.map(session => (
                  <div key={session.id} className="session-card">
                    <div className="session-date">
                      <div className="date">{new Date(session.date).getDate()}</div>
                      <div className="month">{new Date(session.date).toLocaleDateString('fr-FR', { month: 'short' })}</div>
                    </div>
                    <div className="session-details">
                      <h4>{session.type}</h4>
                      <p><strong>Instructeur:</strong> {session.instructor}</p>
                      <p><strong>Lieu:</strong> {session.location}</p>
                      <p><strong>Durée:</strong> {session.duration}</p>
                    </div>
                    <div className="session-time">
                      <span className="time">{session.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="progress-tab">
              <div className="progress-areas">
                <div className="progress-area">
                  <h3>Code de la route</h3>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '85%' }}></div>
                  </div>
                  <p>85% - Excellent niveau</p>
                </div>

                <div className="progress-area">
                  <h3>Conduite en ville</h3>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '70%' }}></div>
                  </div>
                  <p>70% - Bon niveau</p>
                </div>

                <div className="progress-area">
                  <h3>Conduite sur autoroute</h3>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '60%' }}></div>
                  </div>
                  <p>60% - En cours</p>
                </div>

                <div className="progress-area">
                  <h3>Manoeuvres</h3>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '90%' }}></div>
                  </div>
                  <p>90% - Très bon niveau</p>
                </div>
              </div>

              <div className="recent-activity">
                <h3>Activité récente</h3>
                <div className="activity-list">
                  {recentActivity.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-icon">✅</div>
                      <div className="activity-content">
                        <h4>{activity.type}</h4>
                        <p>{activity.description}</p>
                        <span className="activity-date">{activity.date} à {activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
