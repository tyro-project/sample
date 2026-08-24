/**
 * js/components/testimonials.js
 * Renders testimonials with a simple auto-cycling slider.
 */
const Testimonials = {
  slider: null,
  dots:   null,
  current:0,
  timer:  null,
  INTERVAL:5000,

  init() {
    this.slider = document.getElementById('testimonials-slider');
    this.dots   = document.getElementById('testimonials-dots');
    if (!this.slider || !window.TESTIMONIALS_DATA) return;

    this.render();
    this.renderDots();
    this.show(0);
    this.startAuto();

    // Pause on hover
    this.slider.addEventListener('mouseenter', () => this.stopAuto());
    this.slider.addEventListener('mouseleave', () => this.startAuto());
  },

  render() {
    this.slider.innerHTML = window.TESTIMONIALS_DATA.map(t => `
      <div class="testimonial-card" role="listitem" style="min-width:100%;display:none">
        <div class="testimonial-card__stars">${'★'.repeat(t.stars)}</div>
        <blockquote class="testimonial-card__quote">"${t.quote}"</blockquote>
        <img src="${t.avatar}" alt="${t.name}" class="testimonial-card__avatar" width="56" height="56" loading="lazy"
             onerror="this.style.background='var(--clr-surface)'">
        <p class="testimonial-card__name">${t.name}</p>
        <p class="testimonial-card__role">${t.role}</p>
      </div>
    `).join('');
  },

  renderDots() {
    this.dots.innerHTML = window.TESTIMONIALS_DATA.map((_, i) => `
      <button class="testimonial-dot" data-index="${i}" role="tab" aria-label="Go to testimonial ${i+1}"></button>
    `).join('');
    this.dots.querySelectorAll('.testimonial-dot').forEach(dot => {
      dot.addEventListener('click', () => { this.show(+dot.dataset.index); this.stopAuto(); this.startAuto(); });
    });
  },

  show(index) {
    const cards = this.slider.querySelectorAll('.testimonial-card');
    const dotEls= this.dots.querySelectorAll('.testimonial-dot');
    cards.forEach((c,i) => c.style.display = i === index ? 'block' : 'none');
    dotEls.forEach((d,i) => d.classList.toggle('active', i === index));
    this.current = index;
  },

  startAuto() {
    this.timer = setInterval(() => {
      this.show((this.current + 1) % window.TESTIMONIALS_DATA.length);
    }, this.INTERVAL);
  },

  stopAuto() { clearInterval(this.timer); }
};

window.Testimonials = Testimonials;
