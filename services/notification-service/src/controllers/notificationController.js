const Joi = require('joi');
const Notification = require('../models/Notification');

const createSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  task_id: Joi.number().integer().required(),
  message: Joi.string().min(1).required(),
});

exports.create = async (req, res) => {
  try {
    const { error } = createSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const notification = await Notification.create({
      user_id: req.body.user_id,
      task_id: req.body.task_id,
      message: req.body.message,
    });
    res.status(201).json(notification);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

exports.list = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const offset = parseInt(req.query.offset) || 0;

    const notifications = await Notification
      .find({ user_id: req.userId })
      .sort({ created_at: -1 })
      .skip(offset)
      .limit(limit);

    res.json({ data: notifications, limit, offset });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};