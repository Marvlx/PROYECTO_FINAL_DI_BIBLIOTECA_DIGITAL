/**
 * Controlador de Libros
 */

const { Op } = require('sequelize');
const { Libro } = require('../models/modelos');

async function listarLibros(req, res, next) {
  try {
    const { busqueda } = req.query;
    let filtros = {};

    if (busqueda) {
      filtros = {
        [Op.or]: [
          { titulo: { [Op.like]: `%${busqueda}%` } },
          { autor: { [Op.like]: `%${busqueda}%` } }
        ]
      };
    }

    const libros = await Libro.findAll({
      where: filtros,
      order: [['titulo', 'ASC']]
    });

    res.status(200).json({
      estado: 'exito',
      datos: libros,
      total: libros.length
    });
  } catch (error) {
    next(error);
  }
}

async function obtenerLibroPorId(req, res, next) {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Libro no encontrado'
      });
    }

    res.status(200).json({
      estado: 'exito',
      datos: libro
    });
  } catch (error) {
    next(error);
  }
}

async function crearLibro(req, res, next) {
  try {
    const { titulo, autor, categoria, copiasTotales } = req.body;

    const nuevoLibro = await Libro.create({
      titulo,
      autor,
      categoria: categoria || null,
      copiasTotales: copiasTotales || 1,
      copiasDisponibles: copiasTotales || 1
    });

    res.status(201).json({
      estado: 'exito',
      mensaje: 'Libro creado correctamente',
      datos: nuevoLibro
    });
  } catch (error) {
    next(error);
  }
}

async function actualizarLibro(req, res, next) {
  try {
    const { id } = req.params;
    const { titulo, autor, categoria, copiasTotales } = req.body;

    const libro = await Libro.findByPk(id);
    if (!libro) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Libro no encontrado'
      });
    }

    if (titulo) libro.titulo = titulo;
    if (autor) libro.autor = autor;
    if (categoria !== undefined) libro.categoria = categoria;

    if (copiasTotales !== undefined) {
      const diferencia = copiasTotales - libro.copiasTotales;
      libro.copiasTotales = copiasTotales;
      libro.copiasDisponibles = Math.max(0, libro.copiasDisponibles + diferencia);
    }

    await libro.save();

    res.status(200).json({
      estado: 'exito',
      mensaje: 'Libro actualizado correctamente',
      datos: libro
    });
  } catch (error) {
    next(error);
  }
}

async function eliminarLibro(req, res, next) {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        estado: 'error',
        mensaje: 'Libro no encontrado'
      });
    }

    await libro.destroy();

    res.status(200).json({
      estado: 'exito',
      mensaje: 'Libro eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro
};
