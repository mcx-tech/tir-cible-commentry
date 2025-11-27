const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = 'votre_cle_secrete_a_changer'; // À changer en production !

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Données du site (en mémoire - à remplacer par une vraie base de données)
let siteData = {
  nom: 'Stand de Tir Auvergne',
  description: 'Bienvenue sur le meilleur stand de tir de la région !',
  adresse: '123 Route de la Montagne, 63000 Clermont-Ferrand',
  telephone: '+33 4 73 XX XX XX',
  email: 'contact@standtirauvergne.fr',
  horaires: 'Lundi-Dimanche: 09:00 - 18:00',
  tarifs: [
    { nom: 'Séance découverte', prix: '35€' },
    { nom: 'Forfait 10 séances', prix: '300€' },
    { nom: 'Abonnement mensuel', prix: '150€' }
  ],
  evenements: [
    { id: 1, titre: 'Compétition de tir amical', date: '2025-12-15', heure: '14:00', description: 'Venez participer à notre compétition conviviale !' },
    { id: 2, titre: 'Cours pour débutants', date: '2025-12-20', heure: '10:00', description: 'Formation spéciale pour les nouveaux tireurs' }
  ]
};

// Admin par défaut
const adminUser = {
  username: 'admin',
  password: 'admin123' // À changer absolument !
};

// ===== ROUTES PUBLIQUES =====

// Page d'accueil
app.get('/api/site-info', (req, res) => {
  res.json(siteData);
});

// Récupérer les événements
app.get('/api/evenements', (req, res) => {
  res.json(siteData.evenements);
});

// ===== ROUTES ADMIN =====

// Connexion
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === adminUser.username && password === adminUser.password) {
    const token = jwt.sign(
      { username: username, role: 'admin' },
      SECRET_KEY,
      { expiresIn: '24h' }
    );
    res.json({ success: true, token: token });
  } else {
    res.status(401).json({ success: false, message: 'Identifiants incorrects' });
  }
});

// Middleware pour vérifier le token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Token invalide' });
    }
    req.user = decoded;
    next();
  });
};

// Récupérer les données du site (admin)
app.get('/api/admin/site-data', verifyToken, (req, res) => {
  res.json(siteData);
});

// Mettre à jour les infos du site
app.put('/api/admin/site-data', verifyToken, (req, res) => {
  siteData = { ...siteData, ...req.body };
  res.json({ success: true, data: siteData });
});

// Mettre à jour les tarifs
app.put('/api/admin/tarifs', verifyToken, (req, res) => {
  siteData.tarifs = req.body.tarifs;
  res.json({ success: true, tarifs: siteData.tarifs });
});

// Récupérer les événements (admin)
app.get('/api/admin/evenements', verifyToken, (req, res) => {
  res.json(siteData.evenements);
});

// Mettre à jour les événements
app.put('/api/admin/evenements', verifyToken, (req, res) => {
  siteData.evenements = req.body.evenements;
  res.json({ success: true, evenements: siteData.evenements });
});

// Ajouter un événement
app.post('/api/admin/evenements', verifyToken, (req, res) => {
  const newEvent = {
    id: Math.max(...siteData.evenements.map(e => e.id), 0) + 1,
    ...req.body
  };
  siteData.evenements.push(newEvent);
  res.json({ success: true, evenement: newEvent });
});

// Supprimer un événement
app.delete('/api/admin/evenements/:id', verifyToken, (req, res) => {
  siteData.evenements = siteData.evenements.filter(e => e.id !== parseInt(req.params.id));
  res.json({ success: true });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`Accédez à l'admin: http://localhost:${PORT}/admin.html`);
});
