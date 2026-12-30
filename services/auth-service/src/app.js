const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const client = require('prom-client');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Prometheus metrics
client.collectDefaultMetrics();

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

// 404 handler
app.use((req, res) => res.status(404).json({ error: 'Route non trouvée.' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur.' });
});

module.exports = app;