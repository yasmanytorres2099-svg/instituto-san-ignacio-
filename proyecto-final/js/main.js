/* ==========================================================================
   main.js — Instituto San Ignacio
   Interacciones: animaciones al hacer scroll (AOS), marcado del link
   activo en el nav, filtro de novedades y validación simple del form.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Animaciones al hacer scroll
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  // Marcar el link activo del nav según la página actual
  const enlacesNav = document.querySelectorAll('.nav-link-item');
  const rutaActual = window.location.pathname.split('/').pop() || 'index.html';

  enlacesNav.forEach((enlace) => {
    const destino = enlace.getAttribute('href').split('/').pop();
    if (destino === rutaActual) {
      enlace.classList.add('activo');
      enlace.setAttribute('aria-current', 'page');
    }
  });

  // Filtro de categorías en Novedades (si existe en la página)
  const botonesFiltro = document.querySelectorAll('.filtro-categorias button');
  const tarjetasNovedad = document.querySelectorAll('.tarjeta-novedad');

  if (botonesFiltro.length && tarjetasNovedad.length) {
    botonesFiltro.forEach((boton) => {
      boton.addEventListener('click', () => {
        botonesFiltro.forEach((b) => b.classList.remove('activo'));
        boton.classList.add('activo');

        const categoria = boton.dataset.categoria;

        tarjetasNovedad.forEach((tarjeta) => {
          const coincide = categoria === 'todas' || tarjeta.dataset.categoria === categoria;
          tarjeta.style.display = coincide ? '' : 'none';
        });
      });
    });
  }

  // Validación simple del formulario de contacto
  const formContacto = document.querySelector('.form-contacto');

  if (formContacto) {
    formContacto.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const campos = formContacto.querySelectorAll('[required]');
      let valido = true;

      campos.forEach((campo) => {
        if (!campo.value.trim()) {
          valido = false;
          campo.classList.add('is-invalid');
        } else {
          campo.classList.remove('is-invalid');
        }
      });

      const mensajeEstado = formContacto.querySelector('.form-mensaje-estado');

      if (valido) {
        mensajeEstado.textContent = '¡Gracias! Tu mensaje fue enviado. Te responderemos a la brevedad.';
        mensajeEstado.classList.remove('text-danger');
        mensajeEstado.classList.add('text-success');
        formContacto.reset();
      } else {
        mensajeEstado.textContent = 'Por favor completá todos los campos obligatorios.';
        mensajeEstado.classList.remove('text-success');
        mensajeEstado.classList.add('text-danger');
      }
    });
  }
});
