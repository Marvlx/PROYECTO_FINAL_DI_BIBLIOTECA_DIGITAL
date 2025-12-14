/**
 * Controlador de Usuarios
 */

const { Usuario } = require('../models/modelos');

async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await Usuario.findAll({
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      estado: 'exito',
      datos: usuarios,
      total: usuarios.length
    });
  } catch (error) {
    next(error);
  }
}

async function obtenerUsuarioPorId(req, res, next) {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      estado: 'exito',
      datos: usuario
    });
  } catch (error) {
    next(error);
  }
}

async function crearUsuario(req, res, next) {
  try {
    const { nombre, correo, estado } = req.body;

    const usuarioExistente = await Usuario.findOne({ where: { correo } });
    if (usuarioExistente) {
      return res.status(400).json({
        estado: 'error',
        mensaje: 'Ya existe un usuario con ese correo'
      });
    }

    const nuevoUsuario = await Usuario.create({
      nombre,
      correo,
      estado: estado || 'activo'
    });

    res.status(201).json({
      estado: 'exito',
      mensaje: 'Usuario creado correctamente',
      datos: nuevoUsuario
    });
  } catch (error) {
    next(error);
  }
}

async function actualizarUsuario(req, res, next) {
  try {
    const { id } = req.params;
    const { nombre, correo, estado } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Usuario no encontrado'
      });
    }

    if (correo && correo !== usuario.correo) {
      const otroCorreo = await Usuario.findOne({ where: { correo } });
      if (otroCorreo) {
        return res.status(400).json({
          estado: 'error',
          mensaje: 'Ya existe un usuario con ese correo'
        });
      }
    }

    if (nombre) usuario.nombre = nombre;
    if (correo) usuario.correo = correo;
    if (estado) usuario.estado = estado;

    await usuario.save();

    res.status(200).json({
      estado: 'exito',
      mensaje: 'Usuario actualizado correctamente',
      datos: usuario
    });
  } catch (error) {
    next(error);
  }
}

async function eliminarUsuario(req, res, next) {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Usuario no encontrado'
      });
    }

    await usuario.destroy();

    res.status(200).json({
      estado: 'exito',
      mensaje: 'Usuario eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
