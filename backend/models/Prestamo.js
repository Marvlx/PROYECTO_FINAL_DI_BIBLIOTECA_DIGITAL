/**
 * Modelo de Prestamo
 */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/baseDatos');

const Prestamo = sequelize.define(
  'Prestamo',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'id'
      }
    },
    libroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'libros',
        key: 'id'
      }
    },
    fechaPrestamo: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    fechaLimite: {
      type: DataTypes.DATE,
      allowNull: false
    },
    fechaDevolucion: {
      type: DataTypes.DATE,
      allowNull: true
    },
    estado: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'prestado',
      validate: { isIn: [['prestado', 'devuelto']] }
    }
  },
  {
    tableName: 'prestamos',
    timestamps: true
  }
);

module.exports = Prestamo;
