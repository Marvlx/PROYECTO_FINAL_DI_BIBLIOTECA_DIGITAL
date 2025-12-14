const Usuario = require('./Usuario');
const Libro = require('./Libro');
const Prestamo = require('./Prestamo');

// Relaciones
Usuario.hasMany(Prestamo, {
  foreignKey: 'usuarioId',
  as: 'prestamos'
});

Libro.hasMany(Prestamo, {
  foreignKey: 'libroId',
  as: 'prestamos'
});

Prestamo.belongsTo(Usuario, {
  foreignKey: 'usuarioId',
  as: 'usuario'
});

Prestamo.belongsTo(Libro, {
  foreignKey: 'libroId',
  as: 'libro'
});

module.exports = {
  Usuario,
  Libro,
  Prestamo
};
