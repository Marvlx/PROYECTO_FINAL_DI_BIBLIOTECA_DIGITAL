/**
 * Middleware de manejo de errores
 *
 * Devuelve respuestas JSON consistentes para cualquier excepcion
 * que ocurra en las rutas o controladores.
 */

function manejadorErrores(error, req, res, next) {
  console.error('Error:', error);

  const estado = error.status || error.statusCode || 500;
  const mensaje = error.message || 'Error interno del servidor';

  res.status(estado).json({
    estado: 'error',
    mensaje,
    ...(process.env.NODE_ENV === 'development' && { pila: error.stack })
  });
}

module.exports = manejadorErrores;
