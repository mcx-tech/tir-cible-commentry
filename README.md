# Stand de Tir Auvergne - Site Web

Prototype complet d'un site web pour un stand de tir avec zone d'administration sécurisée.

## 🚀 Démarrage rapide

### Installation

1. **Installer Node.js** (si ce n'est pas déjà fait) : https://nodejs.org/

2. **Cloner ou télécharger le projet**

3. **Installer les dépendances** :
```bash
npm install
```

### Lancer le serveur

```bash
npm start
```

Le serveur sera accessible à : **http://localhost:3000**

## 📋 Accès

### Site Public
- **URL** : http://localhost:3000
- Affiche les infos, tarifs et horaires

### Zone Admin
- **URL** : http://localhost:3000/admin.html
- **Identifiants par défaut** :
  - Utilisateur : `admin`
  - Mot de passe : `admin123`

## 🔧 Fonctionnalités

### Site Public
- ✅ Page d'accueil avec infos générales
- ✅ Affichage des tarifs
- ✅ Horaires et coordonnées
- ✅ Design responsive (mobile/desktop)

### Zone Admin
- ✅ Connexion sécurisée
- ✅ Modifier le nom, description, adresse
- ✅ Modifier les horaires et infos de contact
- ✅ Gérer les tarifs (ajouter/modifier/supprimer)
- ✅ Les modifications sont mises à jour en temps réel sur le site public

## 📝 Structure du projet

```
stand-tir-auvergne/
├── server.js          # Serveur Node.js/Express
├── package.json       # Dépendances
├── public/
│   ├── index.html     # Page d'accueil
│   ├── admin.html     # Zone d'administration
│   └── style.css      # Feuille de styles
└── README.md          # Ce fichier
```

## 🔐 Sécurité (Important!)

⚠️ **À faire en production** :
1. Changer le mot de passe admin dans `server.js` (ligne ~10)
2. Changer la clé secrète `SECRET_KEY` dans `server.js`
3. Utiliser une vraie base de données (MongoDB, PostgreSQL, etc.)
4. Ajouter HTTPS
5. Ajouter une limite de tentatives de connexion

## 🎨 Personnalisation

### Modifier les couleurs
Éditez `public/style.css` et cherchez les couleurs :
- `#667eea` - Couleur primaire (bleu)
- `#764ba2` - Couleur secondaire (violet)
- `#ff6b6b` - Couleur d'accent (rouge)

### Modifier le logo
Dans `public/index.html` et `public/admin.html`, remplacez `🎯` par votre logo

### Ajouter des pages
Créez de nouveaux fichiers HTML dans le dossier `public/`

## 📱 Déploiement

### Option 1 : Heroku (gratuit, avec limitations)
```bash
heroku create mon-stand-tir
git push heroku main
```

### Option 2 : Replit
Importez le projet sur replit.com

### Option 3 : Votre serveur
Installez Node.js sur votre serveur et lancez `npm start`

## 🛠️ Prochains développements possibles

- [ ] Base de données pour persister les données
- [ ] Système de réservation en ligne
- [ ] Galerie de photos
- [ ] Blog/Actualités
- [ ] Paiement en ligne
- [ ] Gestion des utilisateurs/clients
- [ ] Formulaire de contact
- [ ] Inscription newsletter

## 📞 Support

Pour toute question, consultez la documentation Express.js :
https://expressjs.com/

Bon développement ! 🎯
