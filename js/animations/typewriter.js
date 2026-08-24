/**
 * js/animations/typewriter.js
 * Cycles through an array of strings with a typewriter effect.
 */
class Typewriter {
  constructor(element, strings, options = {}) {
    this.el       = element;
    this.strings  = strings;
    this.typeSpeed= options.typeSpeed  || 80;
    this.eraseSpeed=options.eraseSpeed || 50;
    this.pause    = options.pause      || 1800;
    this.index    = 0;
    this.charIndex= 0;
    this.isErasing= false;
  }

  tick() {
    const current = this.strings[this.index % this.strings.length];

    if (this.isErasing) {
      this.el.textContent = current.substring(0, --this.charIndex);
      if (this.charIndex === 0) {
        this.isErasing = false;
        this.index++;
        setTimeout(() => this.tick(), 400);
        return;
      }
      setTimeout(() => this.tick(), this.eraseSpeed);
    } else {
      this.el.textContent = current.substring(0, ++this.charIndex);
      if (this.charIndex === current.length) {
        this.isErasing = true;
        setTimeout(() => this.tick(), this.pause);
        return;
      }
      setTimeout(() => this.tick(), this.typeSpeed);
    }
  }

  start() {
    setTimeout(() => this.tick(), 600);
    return this;
  }
}

window.Typewriter = Typewriter;
