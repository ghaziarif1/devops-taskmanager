// src/controllers/projectController.js
const Joi = require('joi');
const Project = require('../models/Project');

const projectSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  description: Joi.string().allow('').optional(),
});

exports.create = async (req, res) => {
  try {
    const { error } = projectSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const project = await Project.create({
      name: req.body.name,
      description: req.body.description || null,
      owner_id: req.userId,
    });
    res.status(201).json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

exports.list = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const offset = parseInt(req.query.offset) || 0;

    const projects = await Project.findAll({
      where: { owner_id: req.userId },
      order: [['created_at', 'DESC']],
      limit,
      offset,
    });
    res.json({ data: projects, limit, offset });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};