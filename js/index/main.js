// Solo para probar el empuje por ahora
const sidebar = document.getElementById('sidebar');
const appContainer = document.getElementById('app-container');

// Simulamos un botón de menú rápido (puedes dispararlo desde consola o luego desde el header)
document.addEventListener('keydown', (e) => {
  if (e.key === 'm') {
    sidebar.classList.toggle('open');
    appContainer.classList.toggle('pushed');
  }
});

// También para probar que el panel de abajo aparece
// document.getElementById('box-bottom').classList.add('visible');