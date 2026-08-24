/**
 * js/components/projects-grid.js
 * Renders project cards, handles category filtering, and triggers modal.
 */
const ProjectsGrid = {
  container: null,

  init() {
    this.container = document.getElementById('projects-grid');
    if (!this.container || !window.PROJECTS_DATA) return;
    this.render();
    this.initFilters();
  },

  render() {
    this.container.innerHTML = window.PROJECTS_DATA.map(p => `
      <article class="project-card reveal-up" data-id="${p.id}" data-category="${p.category.join(' ')}"
               tabindex="0" role="button" aria-label="View ${p.title} project details">
        <div class="project-card__thumbnail">
          <img src="${p.image}" alt="${p.title} screenshot" width="640" height="360" loading="lazy"
               onerror="this.parentElement.style.background='var(--clr-surface)'">
          <div class="project-card__overlay">
            <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" aria-label="Live demo of ${p.title}">Live ↗</a>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm" aria-label="GitHub repo of ${p.title}">Code</a>
          </div>
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${p.title}</h3>
          <p class="project-card__desc">${p.description}</p>
          <div class="project-card__tags">
            ${p.tags.map(t => `<span class="badge badge--neutral">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');

    // Open modal on click/Enter
    this.container.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => ProjectModal.open(card.dataset.id));
      card.addEventListener('keydown', e => { if (e.key === 'Enter') ProjectModal.open(card.dataset.id); });
    });

    requestAnimationFrame(() => initRevealAnimations?.());
  },

  initFilters() {
    document.querySelectorAll('.projects__filter .filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.projects__filter .filter-btn').forEach(b => {
          b.classList.remove('active'); b.setAttribute('aria-selected','false');
        });
        btn.classList.add('active'); btn.setAttribute('aria-selected','true');

        const filter = btn.dataset.filter;
        this.container.querySelectorAll('.project-card').forEach(card => {
          const cats = card.dataset.category.split(' ');
          const match = filter === 'all' || cats.includes(filter);
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }
};

window.ProjectsGrid = ProjectsGrid;
