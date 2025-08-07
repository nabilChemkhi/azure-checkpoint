// backend/server.js
require('dotenv').config(); // Charge les variables d'environnement depuis .env (pour local)
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Pour permettre les requêtes du frontend
const path = require('path'); // Pour gérer les chemins de fichiers

const app = express();
const PORT = process.env.PORT || 5000; // Utilise le port des variables d'env ou 5000 par défaut
const MONGO_URI = process.env.MONGO_URI; // La chaîne de connexion MongoDB

// --- Connexion à MongoDB ---
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connecté avec succès !'))
    .catch(err => console.error('Erreur de connexion MongoDB :', err));

// --- Middlewares Express ---
app.use(cors()); // Active CORS pour toutes les requêtes (important pour le frontend)
app.use(express.json()); // Pour analyser les corps de requête JSON

// --- Routes API ---
const tasksRouter = require('./routes/tasks');
app.use('/api/tasks', tasksRouter); // Toutes les requêtes vers /api/tasks seront gérées par tasksRouter

// --- SERVIR LE FRONTEND REACT EN MODE PRODUCTION ---
// Cette partie est CRUCIALE pour le déploiement sur Azure.
// Elle suppose que ton dossier `build` de React est copié dans `backend/client/build`.
if (process.env.NODE_ENV === 'production') {
    // Indique à Express de servir les fichiers statiques (HTML, CSS, JS)
    // à partir du chemin absolu du dossier 'client/build' à l'intérieur du dossier 'backend'.
    app.use(express.static(path.join(__dirname, 'client', 'build')));

    // Pour toute requête qui n'est pas une requête API (par exemple, navigation directe),
    // Express renvoie le fichier `index.html` de ton application React.
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
    });
}

// --- Démarrage du serveur Express ---
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
    if (process.env.NODE_ENV === 'production') {
        console.log('Serveur servant le frontend depuis:', path.join(__dirname, 'client', 'build'));
    }
});