const express = require('express');
const rutas = express.Router();
const controladorUsuarios = require('../controllers/controladorUsuarios');
const validarSolicitud = require('../middlewares/validarSolicitud');

rutas.get('/', controladorUsuarios.listarUsuarios);
rutas.get('/:id', controladorUsuarios.obtenerUsuarioPorId);
rutas.post('/', validarSolicitud(['nombre', 'correo']), controladorUsuarios.crearUsuario);
rutas.put('/:id', controladorUsuarios.actualizarUsuario);
rutas.delete('/:id', controladorUsuarios.eliminarUsuario);

module.exports = rutas;
