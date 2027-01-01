const app = require('./app');
const mongoose = require('mongoose');
require('dotenv').config();

const PORT = process.env.PORT || 3003;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/notification_db';

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('✅ Connexion MongoDB réussie.');
    app.listen(PORT, () => console.log(`🚀 notification-service démarré sur le port ${PORT}`));
  } catch (err) {
    console.error('❌ Impossible de démarrer le serveur :', err);
    process.exit(1);
  }
}

startServer();