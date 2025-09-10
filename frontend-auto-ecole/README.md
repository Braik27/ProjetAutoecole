# 🚗 Auto-École Pro - Application Frontend

Une application web moderne et responsive pour la gestion d'une auto-école, construite avec React et Vite.

## ✨ Fonctionnalités

### 🏠 Page d'accueil
- Section héro avec appel à l'action
- Présentation des services (Permis B, A, Code de la route, Conduite accompagnée)
- Statistiques de l'auto-école
- Section "Pourquoi nous choisir"
- Call-to-action pour l'inscription

### 🔐 Authentification
- **Connexion** : Formulaire de connexion avec validation
- **Inscription** : Formulaire d'inscription complet avec validation
- **Mot de passe oublié** : Réinitialisation du mot de passe
- Connexion sociale (Google, Facebook)

### 📊 Tableau de bord
- Vue d'ensemble avec statistiques
- Progression par domaine d'apprentissage
- Prochaine session programmée
- Historique des sessions récentes
- Sessions à venir avec actions

### 📅 Gestion des sessions
- Liste des sessions avec filtres
- Recherche par type, instructeur, lieu
- Actions sur les sessions (modifier, annuler)
- Statuts des sessions (à venir, terminée, annulée)

### 👤 Profil utilisateur
- Informations personnelles modifiables
- Détails de formation
- Gestion des documents
- Paramètres de notification
- Contact d'urgence

### 👥 Gestion des utilisateurs (Admin)
- Liste des utilisateurs avec recherche
- Filtres par statut et rôle
- Actions en lot
- Gestion des rôles (élève, instructeur, admin)

## 🛠️ Technologies utilisées

- **React 18** - Bibliothèque JavaScript pour l'interface utilisateur
- **Vite** - Outil de build rapide et moderne
- **React Router DOM** - Routage côté client
- **CSS Modules** - Styles modulaires et organisés
- **Responsive Design** - Interface adaptée à tous les écrans

## 📁 Structure du projet

```
src/
├── component/
│   ├── auth/           # Composants d'authentification
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── Auth.css
│   ├── common/         # Composants communs
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Header.css
│   │   ├── Footer.css
│   │   └── LoadingSpinner.css
│   └── pages/          # Pages principales
│       ├── Home.jsx
│       ├── Dashboard.jsx
│       ├── Sessions.jsx
│       ├── Profile.jsx
│       ├── Users.jsx
│       ├── Home.css
│       ├── Dashboard.css
│       ├── Sessions.css
│       ├── Profile.css
│       └── Users.css
├── App.jsx             # Composant principal avec routage
├── App.css             # Styles globaux
├── main.jsx            # Point d'entrée
└── index.css           # Styles de base
```

## 🚀 Installation et démarrage

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone [url-du-repo]
cd autoecole-app/frontend-auto-ecole

# Installer les dépendances
npm install
# ou
yarn install
```

### Démarrage en mode développement
```bash
npm run dev
# ou
yarn dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

### Build de production
```bash
npm run build
# ou
yarn build
```

## 🎨 Design et UX

### Palette de couleurs
- **Primaire** : #667eea (Bleu)
- **Secondaire** : #764ba2 (Violet)
- **Succès** : #2ecc71 (Vert)
- **Avertissement** : #f39c12 (Orange)
- **Danger** : #e74c3c (Rouge)
- **Neutre** : #2c3e50 (Gris foncé)

### Composants réutilisables
- Boutons avec variantes (primary, secondary, outline, danger)
- Formulaires avec validation
- Cartes avec ombres et animations
- Tableaux responsifs
- Spinners de chargement
- Badges de statut

### Responsive Design
- Mobile-first approach
- Breakpoints : 480px, 768px, 1024px
- Navigation mobile avec menu hamburger
- Tableaux adaptatifs sur petits écrans

## 🔧 Configuration

### Variables d'environnement
Créez un fichier `.env.local` à la racine du projet :

```env
VITE_APP_NAME=Auto-École Pro
VITE_API_URL=http://localhost:3000/api
```

### Personnalisation des thèmes
Modifiez les variables CSS dans `src/App.css` pour personnaliser :
- Couleurs principales
- Typographie
- Espacements
- Ombres et bordures

## 📱 Compatibilité

- **Navigateurs** : Chrome, Firefox, Safari, Edge (versions récentes)
- **Mobile** : iOS Safari, Chrome Mobile, Samsung Internet
- **Tablettes** : iPad, Android Tablets
- **Desktop** : Windows, macOS, Linux

## 🚀 Déploiement

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Serveur statique
```bash
npm run build
# Copier le dossier dist vers votre serveur web
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Email : support@autoecole-pro.fr
- Documentation : [Lien vers la documentation]
- Issues : [Lien vers le système d'issues]

## 🔮 Roadmap

### Version 2.0
- [ ] Système de notifications push
- [ ] Chat en temps réel avec instructeurs
- [ ] Calendrier interactif
- [ ] Système de paiement intégré
- [ ] Application mobile (React Native)

### Version 1.1
- [ ] Mode sombre
- [ ] Internationalisation (i18n)
- [ ] Tests automatisés
- [ ] PWA (Progressive Web App)
- [ ] Optimisations de performance

---

**Développé avec ❤️ pour Auto-École Pro**
