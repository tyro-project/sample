/**
 * js/components/project-modal.js
 * Opens/closes a detail modal for a given project id.
 */
const ProjectModal = {
  modal:   null,
  backdrop:null,
  closeBtn:null,
  body:    null,
  prevFocus:null,

  init() {
    this.modal    = document.getElementById('project-modal');
    this.backdrop = this.modal?.querySelector('.modal__backdrop');
    this.closeBtn = this.modal?.querySelector('.modal__close');
    this.body     = document.getElementById('modal-body');

    this.closeBtn?.addEventListener('click', () => this.close());
    this.backdrop?.addEventListener('click', () => this.close());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.close(); });
  },

  open(id) {
    const project = window.PROJECTS_DATA?.find(p => p.id === id);
    if (!project || !this.modal) return;

    this.prevFocus = document.activeElement;
    this.body.innerHTML = `
      <img src="${project.image}" alt="${project.title}" style="width:100%;border-radius:12px;margin-bottom:1.5rem;aspect-ratio:16/9;object-fit:cover;background:var(--clr-bg)" loading="lazy">
      <h2 id="modal-title">${project.title}</h2>
      <p style="color:var(--clr-text-muted);margin-bottom:1rem">${project.subtitle}</p>
      <p style="line-height:1.75;margin-bottom:1.5rem">${project.longDescription}</p>
      <h3 style="margin-bottom:.75rem;font-size:1rem">Highlights</h3>
      <ul style="list-style:none;display:flex;flex-direction:column;gap:.5rem;margin-bottom:1.5rem">
        ${project.highlights.map(h => `<li style="display:flex;gap:.5rem;align-items:center"><span style="color:var(--clr-accent)">✓</span>${h}</li>`).join('')}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:2rem">
        ${project.tags.map(t => `<span class="badge badge--accent">${t}</span>`).join('')}
      </div>
      <div style="display:flex;gap:1rem;flex-wrap:wrap">
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Live Demo ↗</a>
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">View Code</a>
      </div>
    `;

    this.modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    this.closeBtn?.focus();
  },

  close() {
    if (!this.modal) return;
    this.modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    this.prevFocus?.focus();
  }
};

window.ProjectModal = ProjectModal;
