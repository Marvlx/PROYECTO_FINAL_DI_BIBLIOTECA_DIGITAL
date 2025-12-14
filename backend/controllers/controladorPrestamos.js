/**
 * Controlador de Prestamos
 */

const { Prestamo, Usuario, Libro } = require('../models/modelos');

async function listarPrestamos(req, res, next) {
  try {
    const prestamos = await Prestamo.findAll({
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id', 'nombre', 'correo'] },
        { model: Libro, as: 'libro', attributes: ['id', 'titulo', 'autor'] }
      ],
      order: [['fechaPrestamo', 'DESC']]
    });

    res.status(200).json({
      estado: 'exito',
      datos: prestamos,
      total: prestamos.length
    });
  } catch (error) {
    next(error);
  }
}

async function crearPrestamo(req, res, next) {
  try {
    const { usuarioId, libroId, fechaPrestamo, fechaLimite } = req.body;

    const usuario = await Usuario.findByPk(usuarioId);
    if (!usuario) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Usuario no encontrado'
      });
    }

    const libro = await Libro.findByPk(libroId);
    if (!libro) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Libro no encontrado'
      });
    }

    if (libro.copiasDisponibles <= 0) {
      return res.status(400).json({
        estado: 'error',
        mensaje: 'No hay copias disponibles de este libro'
      });
    }

    const nuevoPrestamo = await Prestamo.create({
      usuarioId,
      libroId,
      fechaPrestamo: fechaPrestamo || new Date(),
      fechaLimite,
      estado: 'prestado'
    });

    libro.copiasDisponibles -= 1;
    await libro.save();

    const prestamoConDetalle = await Prestamo.findByPk(nuevoPrestamo.id, {
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id', 'nombre', 'correo'] },
        { model: Libro, as: 'libro', attributes: ['id', 'titulo', 'autor'] }
      ]
    });

    res.status(201).json({
      estado: 'exito',
      mensaje: 'Prestamo creado correctamente',
      datos: prestamoConDetalle
    });
  } catch (error) {
    next(error);
  }
}

async function devolverPrestamo(req, res, next) {
  try {
    const { id } = req.params;

    const prestamo = await Prestamo.findByPk(id, {
      include: [{ model: Libro, as: 'libro' }]
    });

    if (!prestamo) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Prestamo no encontrado'
      });
    }

    if (prestamo.estado === 'devuelto') {
      return res.status(400).json({
        estado: 'error',
        mensaje: 'Este prestamo ya fue devuelto'
      });
    }

    prestamo.estado = 'devuelto';
    prestamo.fechaDevolucion = new Date();
    await prestamo.save();

    if (prestamo.libro) {
      prestamo.libro.copiasDisponibles += 1;
      await prestamo.libro.save();
    }

    const prestamoActualizado = await Prestamo.findByPk(id, {
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id', 'nombre', 'correo'] },
        { model: Libro, as: 'libro', attributes: ['id', 'titulo', 'autor'] }
      ]
    });

    res.status(200).json({
      estado: 'exito',
      mensaje: 'Prestamo devuelto correctamente',
      datos: prestamoActualizado
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarPrestamos,
  crearPrestamo,
  devolverPrestamo
};
