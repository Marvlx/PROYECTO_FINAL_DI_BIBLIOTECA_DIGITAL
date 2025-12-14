/**
 * Middleware para validar campos obligatorios en el cuerpo de la peticion.
 */

function validarSolicitud(camposObligatorios) {
  return (req, res, next) => {
    if (!req.body) {
      return res.status(400).json({
        estado: 'error',
        mensaje: 'El cuerpo de la peticion esta vacio'
      });
    }

    const faltantes = [];

    for (const campo of camposObligatorios) {
      if (!req.body[campo] || req.body[campo].toString().trim() === '') {
        faltantes.push(campo);
      }
    }

    if (faltantes.length > 0) {
      return res.status(400).json({
        estado: 'error',
        mensaje: `Faltan campos requeridos: ${faltantes.join(', ')}`
      });
    }

    next();
  };
}

module.exports = validarSolicitud;
