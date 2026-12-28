const express = require('express');
const cors = require('cors');

const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Route de santé
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'task-service'
  });
});

// Routes des projets
app.use('/api/projects', projectRoutes);

// Routes des tâches
app.use('/api/tasks', taskRoutes);

// Gestion 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée.' });
});

module.exports = app;