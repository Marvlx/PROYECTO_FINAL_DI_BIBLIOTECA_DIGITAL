/**
 * Modelo de Usuario
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Usuario = sequelize.define(
  'Usuario',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    estado: {
      type: DataTypes.STRING,
      defaultValue: 'activo',
      validate: { isIn: [['activo', 'inactivo']] }
    }
  },
  {
    tableName: 'usuarios',
    timestamps: true
  }
);

module.exports = Usuario;
