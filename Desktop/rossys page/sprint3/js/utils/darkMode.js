export default function darkMode() {
  const botonLuna = document.getElementById('dark-mode-toggle');

  // 1. Al cargar la página, revisamos si el usuario ya tenía el modo oscuro activado antes
  const modoGuardado = localStorage.getItem('theme');
  
  if (modoGuardado === 'dark') {
    document.body.classList.add('dark');
    if (botonLuna) botonLuna.textContent = "☀️";
  } else {
    document.body.classList.remove('dark');
    if (botonLuna) botonLuna.textContent = "🌙";
  }

  // 2. Escuchamos el click para alternar y guardar la opción
  if (botonLuna) {
    botonLuna.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      
      if (document.body.classList.contains('dark')) {
        botonLuna.textContent = "☀️"; // Muestra el sol si pasamos a modo oscuro
        localStorage.setItem('theme', 'dark'); // Guarda en la memoria del navegador
      } else {
        botonLuna.textContent = "🌙"; // <-- CORREGIDO: Ahora vuelve a poner la luna en modo claro
        localStorage.setItem('theme', 'light'); // Guarda en la memoria del navegador
      }
    });
  }
}