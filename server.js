const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = 'votre_cle_secrete_a_changer'; // À changer en production !

// Configuration de multer pour l'upload en mémoire
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Limite à 5MB
  },
  fileFilter: (req, file, cb) => {
    // Accepter seulement les images
    const allowedTypes = /jpeg|jpg|png|gif|svg|webp/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Seules les images sont autorisées (JPEG, PNG, GIF, SVG, WebP)'));
  }
});

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' })); // Augmenter la limite pour les images base64
app.use(express.static('public'));

// Données du site (en mémoire - à remplacer par une vraie base de données)
let siteData = {
  nom: 'Tir Cible Commentry',
  description: 'Bienvenue sur notre stand de tir à Commentry !',
  logo: '', // Logo stocké en base64 (data:image/png;base64,...)
  adresse: 'Commentry, Allier (03)',
  telephone: '+33 4 70 XX XX XX',
  email: 'contact@tirciblecommentry.fr',
  horaires: 'Lundi-Dimanche: 09:00 - 18:00',
  annonces: `<h3>📢 Informations importantes</h3>
<ul>
  <li><strong>Nouvelle saison 2025 :</strong> Les inscriptions sont ouvertes ! Contactez-nous pour plus d'informations.</li>
  <li><strong>Horaires des fêtes :</strong> Le stand sera fermé du 24 au 26 décembre 2024.</li>
  <li><strong>Stage débutants :</strong> Un stage d'initiation aura lieu le 15 janvier 2025. Places limitées !</li>
</ul>

<p><em>Dernière mise à jour : ${new Date().toLocaleDateString('fr-FR')}</em></p>`,
  reglement: `<h1>Règlement Intérieur - Tir Cible Commentry</h1>

<h2>Article 1 : Sécurité</h2>
<p>La sécurité est la priorité absolue sur le stand de tir. Tout manquement aux règles de sécurité entraînera une exclusion immédiate.</p>

<h3>1.1 Port des protections</h3>
<ul>
  <li>Le port de lunettes de protection et de casque anti-bruit est <strong>OBLIGATOIRE</strong>.</li>
  <li>Ces équipements doivent être portés dès l'entrée sur les postes de tir.</li>
</ul>

<h3>1.2 Manipulation des armes</h3>
<ul>
  <li>Ne <strong>JAMAIS</strong> pointer une arme vers une personne.</li>
  <li>L'arme doit toujours être pointée vers les cibles en toutes circonstances.</li>
  <li>Garder le doigt hors de la détente jusqu'à être prêt à tirer.</li>
</ul>

<h2>Article 2 : Discipline</h2>

<h3>2.1 Respect des consignes</h3>
<ul>
  <li>Les tireurs doivent suivre strictement les instructions du personnel du stand.</li>
  <li>Toute désobéissance peut entraîner une exclusion définitive.</li>
</ul>

<h3>2.2 Comportement</h3>
<ul>
  <li>Aucune consommation d'alcool ou de substances illicites n'est tolérée.</li>
  <li>Le respect mutuel entre tireurs est exigé.</li>
</ul>

<h2>Article 3 : Utilisation du stand</h2>

<h3>3.1 Réservation</h3>
<ul>
  <li>Les créneaux de tir doivent être réservés à l'avance.</li>
  <li>Tout retard de plus de 15 minutes entraîne l'annulation de la réservation.</li>
</ul>

<h3>3.2 Nettoyage</h3>
<ul>
  <li>Chaque tireur doit nettoyer son poste après utilisation.</li>
  <li>Les douilles doivent être ramassées et déposées dans les conteneurs prévus.</li>
</ul>

<h2>Article 4 : Mineurs</h2>
<ul>
  <li>Les mineurs de moins de 18 ans doivent être accompagnés d'un adulte responsable.</li>
  <li>L'autorisation parentale écrite est obligatoire.</li>
</ul>

<h2>Article 5 : Responsabilité</h2>
<ul>
  <li>Chaque tireur est responsable de ses actes.</li>
  <li>Le stand décline toute responsabilité en cas de non-respect du présent règlement.</li>
</ul>

<hr>

<p><strong>En utilisant le stand de tir, vous acceptez ce règlement dans son intégralité.</strong></p>
<p><em>Dernière mise à jour : 2025</em></p>`,
  tarifs: [
    { nom: 'Séance découverte', prix: '35€' },
    { nom: 'Forfait 10 séances', prix: '300€' },
    { nom: 'Abonnement mensuel', prix: '150€' }
  ],
  evenements: [
    { id: 1, titre: 'Compétition de tir amical', date: '2025-12-15', heure: '14:00', description: 'Venez participer à notre compétition conviviale !' },
    { id: 2, titre: 'Cours pour débutants', date: '2025-12-20', heure: '10:00', description: 'Formation spéciale pour les nouveaux tireurs' }
  ],
  palmares: [
    {
      id: 1,
      competition: 'Championnat Départemental 2024',
      date: '2024-11-15',
      categorie: 'Pistolet 10m',
      resultats: [
        { position: 1, nom: 'Jean DUPONT', score: '587/600' },
        { position: 2, nom: 'Marie MARTIN', score: '582/600' },
        { position: 3, nom: 'Pierre BERNARD', score: '578/600' }
      ]
    },
    {
      id: 2,
      competition: 'Coupe Régionale Auvergne 2024',
      date: '2024-09-20',
      categorie: 'Carabine 50m',
      resultats: [
        { position: 1, nom: 'Sophie DUBOIS', score: '593/600' },
        { position: 2, nom: 'Luc PETIT', score: '590/600' },
        { position: 3, nom: 'Claire ROUSSEAU', score: '585/600' }
      ]
    }
  ],
  photos: [
    {
      id: 1,
      titre: 'Championnat Départemental 2024',
      description: 'Photos de notre compétition annuelle',
      image: '',
      date: '2024-11-15'
    },
    {
      id: 2,
      titre: 'Rénovation du stand',
      description: 'Travaux de modernisation de nos installations',
      image: '',
      date: '2024-09-01'
    }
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

// Récupérer le palmarès
app.get('/api/palmares', (req, res) => {
  res.json(siteData.palmares);
});

// Récupérer les photos
app.get('/api/photos', (req, res) => {
  res.json(siteData.photos);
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

// Upload du logo
app.post('/api/admin/upload-logo', verifyToken, upload.single('logo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucun fichier fourni' });
    }

    // Convertir l'image en base64
    const base64Image = req.file.buffer.toString('base64');
    const mimeType = req.file.mimetype;
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    // Stocker dans siteData (sera stocké en base de données plus tard)
    siteData.logo = dataUrl;

    res.json({ 
      success: true, 
      message: 'Logo uploadé avec succès',
      logo: dataUrl
    });
  } catch (error) {
    console.error('Erreur upload:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'upload' });
  }
});

// Supprimer le logo
app.delete('/api/admin/logo', verifyToken, (req, res) => {
  siteData.logo = '';
  res.json({ success: true, message: 'Logo supprimé' });
});

// Mettre à jour les infos du site
app.put('/api/admin/site-data', verifyToken, (req, res) => {
  // Ne pas écraser le logo avec cette route
  const { logo, ...otherData } = req.body;
  siteData = { ...siteData, ...otherData };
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

// Mettre à jour le règlement
app.put('/api/admin/reglement', verifyToken, (req, res) => {
  siteData.reglement = req.body.reglement;
  res.json({ success: true, reglement: siteData.reglement });
});

// Mettre à jour le palmarès
app.put('/api/admin/palmares', verifyToken, (req, res) => {
  siteData.palmares = req.body.palmares;
  res.json({ success: true, palmares: siteData.palmares });
});

// Mettre à jour les annonces
app.put('/api/admin/annonces', verifyToken, (req, res) => {
  siteData.annonces = req.body.annonces;
  res.json({ success: true, annonces: siteData.annonces });
});

// Mettre à jour les photos
app.put('/api/admin/photos', verifyToken, (req, res) => {
  siteData.photos = req.body.photos;
  res.json({ success: true, photos: siteData.photos });
});

// Upload une photo
app.post('/api/admin/upload-photo', verifyToken, upload.single('photo'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucun fichier fourni' });
    }

    const base64Image = req.file.buffer.toString('base64');
    const mimeType = req.file.mimetype;
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    res.json({ 
      success: true, 
      message: 'Photo uploadée avec succès',
      image: dataUrl
    });
  } catch (error) {
    console.error('Erreur upload:', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'upload' });
  }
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
