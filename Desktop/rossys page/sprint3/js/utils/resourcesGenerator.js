import { resources } from '../data/resources.js';

export default function resourcesGenerator() {
  const containerTabs = document.getElementById('tabs-container');
  const containerContent = document.getElementById('resources-container');

  if (!containerTabs || !containerContent) return;

  // 1. Pintar botones de pestañas
  containerTabs.innerHTML = resources.map((cat, index) => {
    const activeClass = index === 0 ? 'active-tab' : '';
    return `
      <button class="tab-btn ${activeClass}" data-index="${index}" style="padding: 10px 15px; border: 1px solid var(--grey-light); border-radius: 5px; cursor: pointer; font-weight: var(--font-medium); background: transparent; transition: all var(--transition-fast);">
        ${cat.category}
      </button>
    `;
  }).join('');

  // 2. Función para renderizar el contenido dinámico
  const renderPanelContent = (index) => {
    const categoryData = resources[index];
    containerContent.innerHTML = `
      <div class="tab-panel" style="padding: 20px; border: 1px solid var(--grey-light); border-radius: 8px; background: var(--white); margin-top: 15px;">
        <h3 style="margin-top: 0; color: var(--primary);">${categoryData.category}</h3>
        <ul style="list-style: none; padding: 0; margin: 0;">
          ${categoryData.items.map(item => `
            <li style="margin-bottom: 15px; border-bottom: 1px solid var(--grey-light); padding-bottom: 10px;">
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="font-weight: var(--font-bold); color: var(--secondary); text-decoration: none; display: inline-block; margin-bottom: 3px;">
                ${item.title} ↗
              </a>
              <p style="margin: 0; color: var(--grey-dark); font-size: 0.95rem;">${item.note}</p>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  };

  // Carga inicial de la primera pestaña
  renderPanelContent(0);

  // 3. Escuchar los clics para cambiar de pestaña
  containerTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('tab-btn')) {
      document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active-tab'));
      e.target.classList.add('active-tab');
      const index = e.target.getAttribute('data-index');
      renderPanelContent(index);
    }
  });
}