import React, { useState } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';
import './Profile.css';

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);

  // Simulated user profile data
  const [profileData, setProfileData] = useState({
    personal: {
      firstName: 'Mohamed',
      lastName: 'Ramzy',
      email: 'mohamed.ramzy@email.com',
      phone: '+216 71 234 567',
      dateOfBirth: '1995-03-15',
      address: '123 Rue de la Paix',
      city: 'Tunis',
      postalCode: '1001',
      country: 'Tunisie'
    },
    training: {
      licenseType: 'Permis B - Voiture',
      startDate: '2024-01-02',
      instructor: 'Thaher Ben Ali',
      vehicle: 'Renault Clio',
      progress: 65,
      sessionsCompleted: 12,
      totalSessions: 20
    },
    emergency: {
      contactName: 'Fatma Ramzy',
      contactPhone: '+216 71 234 568',
      contactRelation: 'Épouse',
      medicalInfo: 'Aucune condition médicale'
    }
  });

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsEditing(false);
      alert('Profil mis à jour avec succès !');
    }, 1000);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleInputChange = (section, field, value) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  if (isLoading) {
    return <LoadingSpinner text="Mise à jour en cours..." />;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Mon Profil</h1>
          <p>Gérez vos informations personnelles et suivez votre progression</p>
        </div>

        <div className="profile-tabs">
          <button
            className={`tab-button ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => handleTabChange('personal')}
          >
            Informations personnelles
          </button>
          <button
            className={`tab-button ${activeTab === 'training' ? 'active' : ''}`}
            onClick={() => handleTabChange('training')}
          >
            Formation
          </button>
          <button
            className={`tab-button ${activeTab === 'emergency' ? 'active' : ''}`}
            onClick={() => handleTabChange('emergency')}
          >
            Contact d'urgence
          </button>
        </div>

        <div className="profile-content">
          {activeTab === 'personal' && (
            <div className="profile-section">
              <div className="section-header">
                <h3>Informations personnelles</h3>
                {!isEditing && (
                  <button className="btn btn-outline" onClick={handleEdit}>
                    Modifier
                  </button>
                )}
              </div>

              <div className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Prénom</label>
                    <input
                      type="text"
                      value={profileData.personal.firstName}
                      onChange={(e) => handleInputChange('personal', 'firstName', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="form-group">
                    <label>Nom</label>
                    <input
                      type="text"
                      value={profileData.personal.lastName}
                      onChange={(e) => handleInputChange('personal', 'lastName', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={profileData.personal.email}
                      onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input
                      type="tel"
                      value={profileData.personal.phone}
                      onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Date de naissance</label>
                    <input
                      type="date"
                      value={profileData.personal.dateOfBirth}
                      onChange={(e) => handleInputChange('personal', 'dateOfBirth', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Adresse</label>
                    <input
                      type="text"
                      value={profileData.personal.address}
                      onChange={(e) => handleInputChange('personal', 'address', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Ville</label>
                    <input
                      type="text"
                      value={profileData.personal.city}
                      onChange={(e) => handleInputChange('personal', 'city', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="form-group">
                    <label>Code postal</label>
                    <input
                      type="text"
                      value={profileData.personal.postalCode}
                      onChange={(e) => handleInputChange('personal', 'postalCode', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button className="btn btn-primary" onClick={handleSave}>
                      Enregistrer
                    </button>
                    <button className="btn btn-outline" onClick={handleCancel}>
                      Annuler
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'training' && (
            <div className="profile-section">
              <h3>Informations de formation</h3>
              
              <div className="training-info">
                <div className="info-grid">
                  <div className="info-item">
                    <label>Type de permis</label>
                    <span>{profileData.training.licenseType}</span>
                  </div>
                  <div className="info-item">
                    <label>Date de début</label>
                    <span>{new Date(profileData.training.startDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="info-item">
                    <label>Instructeur</label>
                    <span>{profileData.training.instructor}</span>
                  </div>
                  <div className="info-item">
                    <label>Véhicule</label>
                    <span>{profileData.training.vehicle}</span>
                  </div>
                </div>

                <div className="progress-section">
                  <h4>Progression</h4>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${profileData.training.progress}%` }}
                    ></div>
                  </div>
                  <p>{profileData.training.progress}% - {profileData.training.sessionsCompleted}/{profileData.training.totalSessions} sessions complétées</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="profile-section">
              <h3>Contact d'urgence</h3>
              
              <div className="emergency-info">
                <div className="info-grid">
                  <div className="info-item">
                    <label>Nom du contact</label>
                    <span>{profileData.emergency.contactName}</span>
                  </div>
                  <div className="info-item">
                    <label>Téléphone</label>
                    <span>{profileData.emergency.contactPhone}</span>
                  </div>
                  <div className="info-item">
                    <label>Relation</label>
                    <span>{profileData.emergency.contactRelation}</span>
                  </div>
                  <div className="info-item">
                    <label>Informations médicales</label>
                    <span>{profileData.emergency.medicalInfo}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
