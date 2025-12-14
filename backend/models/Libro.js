/**
 * Modelo de Libro
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Libro = sequelize.define(
  'Libro',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    autor: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    categoria: {
      type: DataTypes.STRING,
      allowNull: true
    },
    copiasTotales: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: { min: 1 }
    },
    copiasDisponibles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: { min: 0 }
    }
  },
  {
    tableName: 'libros',
    timestamps: true
  }
);

module.exports = Libro;
