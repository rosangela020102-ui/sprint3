import { header, footer } from './templates/template.js';
import darkMode from './utils/darkMode.js';
import menu from './utils/menu.js';
import skillsList from './utils/skillsList.js';
import cheatsheetsList from './utils/cheatsheetsList.js';

document.addEventListener('DOMContentLoaded', () => {

    // 1. Inyección de Plantillas Básicas
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (headerPlaceholder) headerPlaceholder.innerHTML = header;
    if (footerPlaceholder) footerPlaceholder.innerHTML = footer;

    // 2. Módulos Globales (Interfaz Base)
    try {
        darkMode();
        menu();
    } catch (error) {
        console.log("Interfaz global activa.");
    }

    // 3. Renderizado de Skills (Solo en Index)
    if (document.getElementById('skills-container')) {
        try {
            skillsList();
        } catch (error) {
            console.error("Error en skillsList:", error);
        }
    }

    // 4. Renderizado de Cheatsheets (Solo en Index)
    if (document.getElementById('cheatsheets-container')) {
        try {
            cheatsheetsList();
        } catch (error) {
            console.error("Error en cheatsheetsList:", error);
        }
    }
});