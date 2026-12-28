// src/controllers/taskController.js
const Joi = require('joi');
const { Op } = require('sequelize');
const Task = require('../models/Task');
const Project = require('../models/Project');

const taskSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  description: Joi.string().allow('').optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  due_date: Joi.date().optional(),
  project_id: Joi.number().integer().required(),
  assignee_id: Joi.number().integer().optional(),
});

const statusSchema = Joi.object({
  status: Joi.string().valid('todo', 'in_progress', 'done').required(),
});

const assignSchema = Joi.object({
  assignee_id: Joi.number().integer().required(),
});

// Créer une tâche
exports.create = async (req, res) => {
  try {
    const { error } = taskSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    // Vérifier que le projet appartient à l'utilisateur
    const project = await Project.findOne({
      where: { id: req.body.project_id, owner_id: req.userId },
    });

    if (!project) return res.status(404).json({ error: 'Projet introuvable.' });

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description || null,
      priority: req.body.priority || 'medium',
      due_date: req.body.due_date || null,
      project_id: req.body.project_id,
      assignee_id: req.body.assignee_id || null,
      status: 'todo',
    });

    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// Lister les tâches
exports.list = async (req, res) => {
  try {
    const where = { deleted_at: null };

    if (req.query.project_id) where.project_id = parseInt(req.query.project_id);
    if (req.query.status) where.status = req.query.status;
    if (req.query.priority) where.priority = req.query.priority;

    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const offset = parseInt(req.query.offset) || 0;

    const tasks = await Task.findAll({
      where,
      order: [['due_date', 'ASC NULLS LAST']],
      limit,
      offset,
    });

    res.json({ data: tasks, limit, offset });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// Modifier le statut d'une tâche
exports.updateStatus = async (req, res) => {
  try {
    const { error } = statusSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const task = await Task.findByPk(req.params.id);

    if (!task || task.deleted_at) {
      return res.status(404).json({ error: 'Tâche introuvable.' });
    }

    // Transitions autorisées : todo → in_progress → done
    const allowed = {
      todo: ['in_progress'],
      in_progress: ['done'],
      done: [],
    };

    if (!allowed[task.status].includes(req.body.status)) {
      return res.status(400).json({
        error: 'Transition invalide: ' + task.status + ' -> ' + req.body.status,
      });
    }

    task.status = req.body.status;
    await task.save();

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// Assigner une tâche
exports.assign = async (req, res) => {
  try {
    const { error } = assignSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const task = await Task.findByPk(req.params.id);

    if (!task || task.deleted_at) {
      return res.status(404).json({ error: 'Tâche introuvable.' });
    }

    task.assignee_id = req.body.assignee_id;
    await task.save();

    // Note: l'émission d'événement task.assigned vers notification-service
    // sera ajoutée dans un commit ultérieur (DEVOPS-8 partie événement)
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// Supprimer une tâche (Soft delete)
exports.remove = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task || task.deleted_at) {
      return res.status(404).json({ error: 'Tâche introuvable.' });
    }

    task.deleted_at = new Date();
    await task.save();

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

// Rapport statistique des tâches
exports.report = async (req, res) => {
  try {
    const { fn, col } = require('sequelize');

    const byStatus = await Task.findAll({
      attributes: ['status', [fn('COUNT', col('id')), 'count']],
      where: { deleted_at: null },
      group: ['status'],
      raw: true,
    });

    const byProject = await Task.findAll({
      attributes: ['project_id', [fn('COUNT', col('id')), 'count']],
      where: { deleted_at: null },
      group: ['project_id'],
      raw: true,
    });

    res.json({
      by_status: byStatus.reduce(
        (acc, r) => ({ ...acc, [r.status]: parseInt(r.count) }),
        {}
      ),
      by_project: byProject.map((r) => ({
        project_id: r.project_id,
        count: parseInt(r.count),
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};