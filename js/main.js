/* ============ JAVASCRIPT ============ */
// Marca que JS está activo para habilitar las animaciones
document.documentElement.classList.add('js');

// 1) Animación al hacer scroll: muestra cada elemento al entrar en pantalla
const io = new IntersectionObserver((entradas) => {
  entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 2) Formulario: validación simple y mensaje de confirmación
// (Para recibir los mensajes realmente, conecta este formulario a tu correo o servicio preferido)
const form = document.getElementById('form');
const msg = document.getElementById('msg');
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const datos = new FormData(form);
  const vacio = ['nombre', 'contacto', 'mensaje'].some(k => !String(datos.get(k)).trim());
  if (vacio) { msg.textContent = 'Completa todos los campos para enviar tu mensaje.'; return; }
  msg.textContent = '¡Gracias, ' + String(datos.get('nombre')).trim() + '! Te contactaremos pronto.';
  form.reset();
});
