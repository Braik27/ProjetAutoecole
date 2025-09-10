import React, { useState } from 'react';
import LoadingSpinner from '../common/LoadingSpinner';
import './Users.css';

const Users = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Simulated users data
  const users = [
    {
      id: 1,
      name: 'Mohamed Ramzy',
      email: 'mohamed.ramzy@email.com',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-02',
      lastLogin: '2024-01-10',
      instructor: 'Thaher Ben Ali'
    },
    {
      id: 2,
      name: 'Fatma Mansouri',
      email: 'fatma.mansouri@email.com',
      role: 'instructor',
      status: 'active',
      joinDate: '2023-06-15',
      lastLogin: '2024-01-10',
      instructor: 'N/A'
    },
    {
      id: 3,
      name: 'Thaher Ben Ali',
      email: 'thaher.benali@email.com',
      role: 'instructor',
      status: 'active',
      joinDate: '2023-03-10',
      lastLogin: '2024-01-10',
      instructor: 'N/A'
    },
    {
      id: 4,
      name: 'Ahmed Karray',
      email: 'ahmed.karray@email.com',
      role: 'student',
      status: 'inactive',
      joinDate: '2023-11-20',
      lastLogin: '2023-12-15',
      instructor: 'Fatma Mansouri'
    },
    {
      id: 5,
      name: 'Sara Trabelsi',
      email: 'sara.trabelsi@email.com',
      role: 'student',
      status: 'active',
      joinDate: '2024-01-05',
      lastLogin: '2024-01-09',
      instructor: 'Thaher Ben Ali'
    },
    {
      id: 6,
      name: 'Youssef Mejri',
      email: 'youssef.mejri@email.com',
      role: 'admin',
      status: 'active',
      joinDate: '2022-09-01',
      lastLogin: '2024-01-10',
      instructor: 'N/A'
    }
  ];

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleUserSelection = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  const handleBulkAction = (action) => {
    if (selectedUsers.length === 0) {
      alert('Veuillez sélectionner au moins un utilisateur');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(`${action} effectué pour ${selectedUsers.length} utilisateur(s)`);
      setSelectedUsers([]);
    }, 1000);
  };

  const filteredUsers = users.filter(user => {
    const matchesFilter = selectedFilter === 'all' || user.status === selectedFilter;
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="status-badge active">Actif</span>;
      case 'inactive':
        return <span className="status-badge inactive">Inactif</span>;
      case 'suspended':
        return <span className="status-badge suspended">Suspendu</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span className="role-badge admin">Administrateur</span>;
      case 'instructor':
        return <span className="role-badge instructor">Instructeur</span>;
      case 'student':
        return <span className="role-badge student">Élève</span>;
      default:
        return <span className="role-badge">{role}</span>;
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Traitement en cours..." />;
  }

  return (
    <div className="users-page">
      <div className="container">
        <div className="users-header">
          <h1>Gestion des Utilisateurs</h1>
          <p>Gérez les comptes utilisateurs, les rôles et les permissions</p>
          <button className="btn btn-primary">Ajouter un utilisateur</button>
        </div>

        <div className="users-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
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
              Tous
            </button>
            <button
              className={`filter-btn ${selectedFilter === 'active' ? 'active' : ''}`}
              onClick={() => handleFilterChange('active')}
            >
              Actifs
            </button>
            <button
              className={`filter-btn ${selectedFilter === 'inactive' ? 'active' : ''}`}
              onClick={() => handleFilterChange('inactive')}
            >
              Inactifs
            </button>
          </div>
        </div>

        {selectedUsers.length > 0 && (
          <div className="bulk-actions">
            <span>{selectedUsers.length} utilisateur(s) sélectionné(s)</span>
            <div className="bulk-buttons">
              <button
                className="btn btn-outline"
                onClick={() => handleBulkAction('Activation')}
              >
                Activer
              </button>
              <button
                className="btn btn-outline"
                onClick={() => handleBulkAction('Désactivation')}
              >
                Désactiver
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleBulkAction('Suppression')}
              >
                Supprimer
              </button>
            </div>
          </div>
        )}

        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length}
                    onChange={handleSelectAll}
                  />
                </th>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th>Date d'inscription</th>
                <th>Dernière connexion</th>
                <th>Instructeur</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleUserSelection(user.id)}
                    />
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{getRoleBadge(user.role)}</td>
                  <td>{getStatusBadge(user.status)}</td>
                  <td>{new Date(user.joinDate).toLocaleDateString('fr-FR')}</td>
                  <td>{new Date(user.lastLogin).toLocaleDateString('fr-FR')}</td>
                  <td>{user.instructor}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-outline btn-small">Modifier</button>
                      <button className="btn btn-danger btn-small">Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="no-users">
            <p>Aucun utilisateur trouvé avec les critères sélectionnés.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setSelectedFilter('all');
                setSearchTerm('');
              }}
            >
              Voir tous les utilisateurs
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;
