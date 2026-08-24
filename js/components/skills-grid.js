/**
 * js/components/skills-grid.js
 * Renders skill cards and handles category filtering.
 */
const SkillsGrid = {
  container: null,
  current:   'all',

  init() {
    this.container = document.getElementById('skills-grid');
    if (!this.container || !window.SKILLS_DATA) return;

    this.render('all');
    this.initFilters();
  },

  render(filter) {
    const skills = filter === 'all'
      ? window.SKILLS_DATA
      : window.SKILLS_DATA.filter(s => s.category === filter);

    this.container.innerHTML = skills.map(s => `
      <div class="skill-card reveal-up" data-category="${s.category}" aria-label="${s.name} - ${s.level}">
        <div class="skill-card__icon-wrap">
          <img class="skill-card__icon" src="${s.icon}" alt="${s.name} logo" width="48" height="48" loading="lazy"
               onerror="this.style.display='none'">
        </div>
        <span class="skill-card__name">${s.name}</span>
        <span class="badge badge--accent skill-card__level">${s.level}</span>
      </div>
    `).join('');

    // Re-trigger reveal animations on freshly rendered cards
    requestAnimationFrame(() => initRevealAnimations?.());
  },

  initFilters() {
    document.querySelectorAll('[data-filter]').forEach(btn => {
      if (!btn.closest('.skills__filter')) return;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.skills__filter .filter-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        this.render(btn.dataset.filter);
      });
    });
  }
};

window.SkillsGrid = SkillsGrid;
