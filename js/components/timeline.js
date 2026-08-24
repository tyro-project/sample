/**
 * js/components/timeline.js
 * Renders the professional journey timeline.
 */
const Timeline = {
  init() {
    const track = document.getElementById('timeline-track');
    if (!track || !window.TIMELINE_DATA) return;

    track.innerHTML = window.TIMELINE_DATA.map((item, i) => `
      <div class="timeline-item reveal-up" style="animation-delay:${i * 0.1}s">
        ${i % 2 === 0 ? `
          <div class="timeline-content">
            <div class="timeline-content__date">${item.date}</div>
            <h3 class="timeline-content__title">${item.title}</h3>
            <p class="timeline-content__org">${item.organization}</p>
            <p class="timeline-content__desc">${item.description}</p>
          </div>
          <div class="timeline-dot" aria-hidden="true"></div>
          <div></div>
        ` : `
          <div></div>
          <div class="timeline-dot" aria-hidden="true"></div>
          <div class="timeline-content">
            <div class="timeline-content__date">${item.date}</div>
            <h3 class="timeline-content__title">${item.title}</h3>
            <p class="timeline-content__org">${item.organization}</p>
            <p class="timeline-content__desc">${item.description}</p>
          </div>
        `}
      </div>
    `).join('');
  }
};

window.Timeline = Timeline;
