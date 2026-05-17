import { skills } from '../data/skills.js';

export default function skillsList() {
  const contenedorSkills = document.getElementById('skills-container');

  if (contenedorSkills) {
    const skillsDominadas = skills.filter(skill => skill.state === "dominada");

    const htmlSkills = skillsDominadas.map(skill => {
      return `
        <div class="skill-card" style="border: 1px solid var(--grey); padding: 15px; border-radius: 8px; margin: 10px 0; display: flex; align-items: center; gap: 15px;">
          
          <span style="font-size: 2.5rem; display: inline-block; min-width: 40px; text-align: center;">
            ${skill.icon}
          </span>
          
          <div>
            <h3>${skill.name} - <span style="font-size: 0.9rem; color: var(--primary);">${skill.level}</span></h3>
            <p>${skill.description}</p>
            <div class="tags" style="margin-top: 5px;">
              ${skill.tags.map(tag => `<span style="background: var(--grey-light); padding: 2px 6px; border-radius: 4px; font-size: 0.8rem; margin-right: 5px; color: var(--dark);">${tag}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');

    contenedorSkills.innerHTML = htmlSkills;
  }
}