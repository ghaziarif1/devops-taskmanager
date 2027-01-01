// src/config/database.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/task_db',
  {
    dialect: 'postgres',
    logging: false,
  }
);

module.exports = sequelize;