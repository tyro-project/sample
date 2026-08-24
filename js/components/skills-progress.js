/**
 * js/components/skills-progress.js
 * Renders animated skill progress bars for featured skills.
 */
const SkillsProgress = {
  init() {
    const container = document.getElementById('skills-progress');
    if (!container || !window.SKILLS_DATA || !window.SKILLS_FEATURED) return;

    const featured = window.SKILLS_FEATURED
      .map(id => window.SKILLS_DATA.find(s => s.id === id))
      .filter(Boolean);

    container.innerHTML = featured.map(s => `
      <div class="progress-item">
        <div class="progress-item__header">
          <span class="progress-item__label">${s.name}</span>
          <span class="progress-item__value">${s.percent}%</span>
        </div>
        <div class="progress-bar" role="progressbar" aria-valuenow="${s.percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${s.name} proficiency">
          <div class="progress-bar__fill" data-width="${s.percent}"></div>
        </div>
      </div>
    `).join('');

    // Animate on scroll into view
    const fills = container.querySelectorAll('.progress-bar__fill');
    observeOnce([...fills], fill => {
      fill.style.width = fill.dataset.width + '%';
    });
  }
};

window.SkillsProgress = SkillsProgress;
