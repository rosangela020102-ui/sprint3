import { cheatsheets } from '../data/cheatsheets.js';

export default function cheatsheetsList() {
  const container = document.getElementById('cheatsheets-container');
  if (!container) return;

  container.innerHTML = ""; 

  cheatsheets.forEach(sheet => {
    const card = document.createElement('div');
    card.className = 'cheatsheet-card'; 
    
    // SOLUCIÓN MANUAL: Forzamos la página exacta según el nombre de la tarjeta
    card.addEventListener('click', () => {
      const nombre = sheet.name.toUpperCase().trim();
      
      if (nombre.includes("HTML")) {
        window.location.href = "./cheatsheet-html.html";
      } else if (nombre.includes("CSS")) {
        window.location.href = "./cheatsheet-css.html";
      } else if (nombre.includes("JS") || nombre.includes("JAVASCRIPT")) {
        window.location.href = "./cheatsheet-js.html";
      } else {
        // Por si acaso busca otra cosa, vuelve al index
        window.location.href = "./index.html";
      }
    });

    card.innerHTML = `
      <div class="cheatsheet-icon-container">
        <span class="cheatsheet-emoji">${sheet.icon}</span>
      </div>
      <div class="cheatsheet-info">
        <h3>Guía Completa de ${sheet.name}</h3>
        <p>Conceptos clave, trucos y ejemplos de código estructurados. ¡Haz clic para entrar!</p>
      </div>
    `;
    
    container.appendChild(card);
  });
}