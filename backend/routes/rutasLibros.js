const express = require('express');
const rutas = express.Router();
const controladorLibros = require('../controllers/controladorLibros');
const validarSolicitud = require('../middlewares/validarSolicitud');

rutas.get('/', controladorLibros.listarLibros);
rutas.get('/:id', controladorLibros.obtenerLibroPorId);
rutas.post('/', validarSolicitud(['titulo', 'autor']), controladorLibros.crearLibro);
rutas.put('/:id', controladorLibros.actualizarLibro);
rutas.delete('/:id', controladorLibros.eliminarLibro);

module.exports = rutas;
