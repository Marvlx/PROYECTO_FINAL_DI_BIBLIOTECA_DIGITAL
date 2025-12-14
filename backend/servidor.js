/**
 * Servidor principal de la aplicacion
 *
 * Levanta Express, registra las rutas de la API y sincroniza la base de datos.
 */

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/baseDatos');

// Rutas
const rutasUsuarios = require('./routes/rutasUsuarios');
const rutasLibros = require('./routes/rutasLibros');
const rutasPrestamos = require('./routes/rutasPrestamos');

// Middlewares
const manejadorErrores = require('./middlewares/manejadorErrores');

const app = express();
const PUERTO = 3000;

// Parseo de JSON y CORS
app.use(express.json());
app.use(cors());

// Prefijos de la API en español
app.use('/api/usuarios', rutasUsuarios);
app.use('/api/libros', rutasLibros);
app.use('/api/prestamos', rutasPrestamos);

// Ruta de estado
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Biblioteca Digital operativa',
    endpoints: {
      usuarios: '/api/usuarios',
      libros: '/api/libros',
      prestamos: '/api/prestamos'
    }
  });
});

// Manejo de errores (siempre al final)
app.use(manejadorErrores);

async function iniciarServidor() {
  try {
    await sequelize.sync({ force: false });
    console.log('Base de datos conectada y sincronizada');

    app.listen(PUERTO, () => {
      console.log(`Servidor en http://localhost:${PUERTO}`);
      console.log(`API disponible en http://localhost:${PUERTO}/api`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

iniciarServidor();
