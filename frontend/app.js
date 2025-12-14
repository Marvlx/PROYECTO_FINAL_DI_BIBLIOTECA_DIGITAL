
const URL_API = 'http://localhost:3000/api';

class LibroUI {
  constructor(libro) {
    this.id = libro.id;
    this.titulo = libro.titulo;
    this.autor = libro.autor;
    this.categoria = libro.categoria || 'Sin categoria';
    this.copiasTotales = libro.copiasTotales;
    this.copiasDisponibles = libro.copiasDisponibles;
  }

  fila() {
    return `
      <tr>
        <td>${this.id}</td>
        <td>${this.titulo}</td>
        <td>${this.autor}</td>
        <td>${this.categoria}</td>
        <td>${this.copiasTotales}</td>
        <td>${this.copiasDisponibles}</td>
      </tr>
    `;
  }
}

function mostrarMensaje(texto, tipo = 'info') {
  const zona = document.getElementById('zonaMensajes');
  const nodo = document.createElement('div');
  nodo.className = `mensaje ${tipo}`;
  nodo.textContent = texto;
  zona.appendChild(nodo);
  setTimeout(() => nodo.remove(), 4500);
}

async function cargarLibros(busqueda = '') {
  try {
    const query = busqueda ? `?busqueda=${encodeURIComponent(busqueda)}` : '';
    const respuesta = await fetch(`${URL_API}/libros${query}`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los libros');

    const resultado = await respuesta.json();
    const datos = resultado.datos || [];
    const cuerpo = document.getElementById('cuerpoLibros');
    cuerpo.innerHTML = '';

    if (datos.length === 0) {
      cuerpo.innerHTML = '<tr><td colspan="6">No hay libros registrados</td></tr>';
      return;
    }

    datos.forEach((libro) => {
      const vista = new LibroUI(libro);
      cuerpo.innerHTML += vista.fila();
    });

    mostrarMensaje(`Libros cargados: ${datos.length}`, 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function buscarLibros() {
  const termino = document.getElementById('entradaBusqueda').value.trim();
  if (!termino) {
    mostrarMensaje('Escribe algo para buscar', 'error');
    return;
  }
  await cargarLibros(termino);
}

async function agregarLibro(evento) {
  evento.preventDefault();
  const titulo = document.getElementById('tituloLibro').value.trim();
  const autor = document.getElementById('autorLibro').value.trim();
  const categoria = document.getElementById('categoriaLibro').value.trim();
  const copiasTotales = parseInt(document.getElementById('copiasLibro').value, 10);

  if (!titulo || !autor) {
    mostrarMensaje('Completa titulo y autor', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/libros`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, autor, categoria: categoria || null, copiasTotales })
    });

    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.mensaje || 'Error al crear el libro');

    document.getElementById('formularioLibro').reset();
    await cargarLibros();
    mostrarMensaje(resultado.mensaje || 'Libro agregado', 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function cargarUsuarios() {
  try {
    const respuesta = await fetch(`${URL_API}/usuarios`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los usuarios');

    const resultado = await respuesta.json();
    const usuarios = resultado.datos || [];
    const cuerpo = document.getElementById('cuerpoUsuarios');
    cuerpo.innerHTML = '';

    if (usuarios.length === 0) {
      cuerpo.innerHTML = '<tr><td colspan="5">No hay usuarios registrados</td></tr>';
      return;
    }

    usuarios.forEach((usuario) => {
      cuerpo.innerHTML += `
        <tr>
          <td>${usuario.id}</td>
          <td>${usuario.nombre}</td>
          <td>${usuario.correo}</td>
          <td>usuario</td>
          <td>${usuario.estado}</td>
        </tr>
      `;
    });

    mostrarMensaje(`Usuarios cargados: ${usuarios.length}`, 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function agregarUsuario(evento) {
  evento.preventDefault();
  const nombre = document.getElementById('nombreUsuario').value.trim();
  const correo = document.getElementById('correoUsuario').value.trim();

  if (!nombre || !correo) {
    mostrarMensaje('Nombre y correo son obligatorios', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo })
    });

    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.mensaje || 'Error al registrar el usuario');

    document.getElementById('formularioUsuario').reset();
    await cargarUsuarios();
    mostrarMensaje(resultado.mensaje || 'Usuario registrado', 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function cargarPrestamos() {
  try {
    const respuesta = await fetch(`${URL_API}/prestamos`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los prestamos');

    const resultado = await respuesta.json();
    const prestamos = resultado.datos || [];
    const cuerpo = document.getElementById('cuerpoPrestamos');
    cuerpo.innerHTML = '';

    if (prestamos.length === 0) {
      cuerpo.innerHTML = '<tr><td colspan="7">No hay prestamos registrados</td></tr>';
      return;
    }

    prestamos.forEach((prestamo) => {
      const fechaPrestamo = new Date(prestamo.fechaPrestamo).toLocaleDateString('es-ES');
      const fechaLimite = new Date(prestamo.fechaLimite).toLocaleDateString('es-ES');
      const fechaDevolucion = prestamo.fechaDevolucion
        ? new Date(prestamo.fechaDevolucion).toLocaleDateString('es-ES')
        : 'Pendiente';

      cuerpo.innerHTML += `
        <tr>
          <td>${prestamo.id}</td>
          <td>${prestamo.usuario ? prestamo.usuario.nombre : 'N/D'}</td>
          <td>${prestamo.libro ? prestamo.libro.titulo : 'N/D'}</td>
          <td>${fechaPrestamo}</td>
          <td>${fechaLimite}</td>
          <td>${fechaDevolucion}</td>
          <td>${prestamo.estado}</td>
        </tr>
      `;
    });

    mostrarMensaje(`Prestamos cargados: ${prestamos.length}`, 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function agregarPrestamo(evento) {
  evento.preventDefault();
  const usuarioId = parseInt(document.getElementById('idUsuarioPrestamo').value, 10);
  const libroId = parseInt(document.getElementById('idLibroPrestamo').value, 10);
  const fechaLimite = document.getElementById('fechaLimitePrestamo').value;

  if (!usuarioId || !libroId || !fechaLimite) {
    mostrarMensaje('Todos los campos son necesarios', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/prestamos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuarioId, libroId, fechaLimite })
    });

    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.mensaje || 'No se pudo crear el prestamo');

    document.getElementById('formularioPrestamo').reset();
    await cargarPrestamos();
    await cargarLibros();
    mostrarMensaje(resultado.mensaje || 'Prestamo registrado', 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

async function devolverPrestamo(evento) {
  evento.preventDefault();
  const prestamoId = parseInt(document.getElementById('idPrestamoDevolver').value, 10);

  if (!prestamoId) {
    mostrarMensaje('Indica el ID del prestamo', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${URL_API}/prestamos/${prestamoId}/devolver`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' }
    });

    const resultado = await respuesta.json();
    if (!respuesta.ok) throw new Error(resultado.mensaje || 'No se pudo devolver el prestamo');

    document.getElementById('formularioDevolucion').reset();
    await cargarPrestamos();
    await cargarLibros();
    mostrarMensaje(resultado.mensaje || 'Prestamo devuelto', 'exito');
  } catch (error) {
    console.error(error);
    mostrarMensaje(error.message, 'error');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  cargarLibros();

  document.getElementById('botonBuscar').addEventListener('click', buscarLibros);
  document.getElementById('botonVerLibros').addEventListener('click', () => cargarLibros());
  document.getElementById('formularioLibro').addEventListener('submit', agregarLibro);
  document.getElementById('entradaBusqueda').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      buscarLibros();
    }
  });

  document.getElementById('botonVerUsuarios').addEventListener('click', cargarUsuarios);
  document.getElementById('formularioUsuario').addEventListener('submit', agregarUsuario);

  document.getElementById('botonVerPrestamos').addEventListener('click', cargarPrestamos);
  document.getElementById('formularioPrestamo').addEventListener('submit', agregarPrestamo);
  document.getElementById('formularioDevolucion').addEventListener('submit', devolverPrestamo);
});
