import React, { useState } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';
import './Sessions.css';

const Sessions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Simulated sessions data
  const sessions = [
    {
      id: 1,
      type: 'Conduite en ville',
      instructor: 'Thaher Ben Ali',
      date: '2024-01-15',
      time: '14:00',
      duration: '1h30',
      location: 'Centre-ville de Tunis',
      price: '45 دينار تونسي',
      status: 'available',
      vehicle: 'Renault Clio'
    },
    {
      id: 2,
      type: 'Code de la route',
      instructor: 'Fatma Mansouri',
      date: '2024-01-16',
      time: '10:00',
      duration: '2h00',
      location: 'Salle de cours',
      price: '25 دينار تونسي',
      status: 'available',
      vehicle: 'N/A'
    },
    {
      id: 3,
      type: 'Conduite sur autoroute',
      instructor: 'Mohamed Ramzy',
      date: '2024-01-17',
      time: '16:00',
      duration: '2h00',
      location: 'Autoroute A1',
      price: '55 دينار تونسي',
      status: 'booked',
      vehicle: 'Peugeot 208'
    },
    {
      id: 4,
      type: 'Manoeuvres',
      instructor: 'Thaher Ben Ali',
      date: '2024-01-18',
      time: '09:00',
      duration: '1h00',
      location: 'Parc de manoeuvres',
      price: '35 دينار تونسي',
      status: 'available',
      vehicle: 'Renault Clio'
    },
    {
      id: 5,
      type: 'Conduite en ville',
      instructor: 'Fatma Mansouri',
      date: '2024-01-19',
      time: '15:00',
      duration: '1h30',
      location: 'Quartier résidentiel',
      price: '45 دينار تونسي',
      status: 'available',
      vehicle: 'Peugeot 208'
    },
    {
      id: 6,
      type: 'Révision générale',
      instructor: 'Mohamed Ramzy',
      date: '2024-01-20',
      time: '11:00',
      duration: '2h30',
      location: 'Circuit de formation',
      price: '65 دينار تونسي',
      status: 'available',
      vehicle: 'Renault Clio'
    }
  ];

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleBookSession = (sessionId) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert('Session réservée avec succès !');
    }, 1000);
  };

  const filteredSessions = sessions.filter(session => {
    const matchesFilter = selectedFilter === 'all' || session.status === selectedFilter;
    const matchesSearch = session.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'available':
        return <span className="status-badge available">Disponible</span>;
      case 'booked':
        return <span className="status-badge booked">Réservée</span>;
      case 'completed':
        return <span className="status-badge completed">Terminée</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Réservation en cours..." />;
  }

  return (
    <div className="sessions-page">
      <div className="container">
        <div className="sessions-header">
          <h1>Nos Sessions de Formation</h1>
          <p>Choisissez parmi nos sessions disponibles et réservez votre créneau</p>
        </div>

        <div className="sessions-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Rechercher une session..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              Toutes
            </button>
            <button
              className={`filter-btn ${selectedFilter === 'available' ? 'active' : ''}`}
              onClick={() => handleFilterChange('available')}
            >
              Disponibles
            </button>
            <button
              className={`filter-btn ${selectedFilter === 'booked' ? 'active' : ''}`}
              onClick={() => handleFilterChange('booked')}
            >
              Réservées
            </button>
          </div>
        </div>

        <div className="sessions-grid">
          {filteredSessions.map(session => (
            <div key={session.id} className="session-card">
              <div className="session-header">
                <h3>{session.type}</h3>
                {getStatusBadge(session.status)}
              </div>

              <div className="session-details">
                <div className="detail-row">
                  <span className="label">Instructeur:</span>
                  <span className="value">{session.instructor}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Date:</span>
                  <span className="value">{new Date(session.date).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Heure:</span>
                  <span className="value">{session.time}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Durée:</span>
                  <span className="value">{session.duration}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Lieu:</span>
                  <span className="value">{session.location}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Véhicule:</span>
                  <span className="value">{session.vehicle}</span>
                </div>
              </div>

              <div className="session-footer">
                <div className="session-price">
                  <span className="price">{session.price}</span>
                </div>
                {session.status === 'available' && (
                  <button
                    className="btn btn-primary"
                    onClick={() => handleBookSession(session.id)}
                  >
                    Réserver
                  </button>
                )}
                {session.status === 'booked' && (
                  <button className="btn btn-outline" disabled>
                    Déjà réservée
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredSessions.length === 0 && (
          <div className="no-sessions">
            <p>Aucune session trouvée avec les critères sélectionnés.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setSelectedFilter('all');
                setSearchTerm('');
              }}
            >
              Voir toutes les sessions
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sessions;
