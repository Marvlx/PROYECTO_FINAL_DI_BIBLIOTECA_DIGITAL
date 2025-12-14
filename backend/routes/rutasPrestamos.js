const express = require('express');
const rutas = express.Router();
const controladorPrestamos = require('../controllers/controladorPrestamos');
const validarSolicitud = require('../middlewares/validarSolicitud');

rutas.get('/', controladorPrestamos.listarPrestamos);
rutas.post('/', validarSolicitud(['usuarioId', 'libroId', 'fechaLimite']), controladorPrestamos.crearPrestamo);
rutas.put('/:id/devolver', controladorPrestamos.devolverPrestamo);

module.exports = rutas;
