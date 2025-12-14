const { Sequelize } = require('sequelize');

// Instancia de Sequelize apuntando a un archivo SQLite local
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './base-datos.sqlite',
  logging: false
});

module.exports = sequelize;
