const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user_id: { type: Number, required: true, index: true },
  task_id: { type: Number, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notification', notificationSchema);