/**
 * js/components/contact-form.js
 * Handles contact form validation and submission.
 */
const ContactForm = {
  form:      null,
  submitBtn: null,
  charCount: null,

  RULES: {
    name:    [Validators.required, Validators.minLen(2), Validators.maxLen(60), Validators.noHtml],
    email:   [Validators.required, Validators.email],
    subject: [Validators.required, Validators.minLen(5), Validators.maxLen(120)],
    message: [Validators.required, Validators.minLen(20), Validators.maxLen(500)],
  },

  init() {
    this.form      = document.getElementById('contact-form');
    this.submitBtn = document.getElementById('submit-btn');
    this.charCount = document.getElementById('char-count');
    if (!this.form) return;

    this.form.addEventListener('submit', e => this.onSubmit(e));

    // Live character count for message
    const messageInput = document.getElementById('message');
    messageInput?.addEventListener('input', () => {
      const len = messageInput.value.length;
      if (this.charCount) this.charCount.textContent = `${len} / 500`;
    });

    // Real-time validation on blur
    Object.keys(this.RULES).forEach(name => {
      const input = this.form.querySelector(`[name="${name}"]`);
      input?.addEventListener('blur', () => this.validateOne(name, input));
    });
  },

  validateOne(name, input) {
    const errorEl = document.getElementById(`${name}-error`);
    const error   = validateField(input.value, this.RULES[name]);
    showFieldError(input, errorEl, error);
    return !error;
  },

  validateAll() {
    return Object.keys(this.RULES).every(name => {
      const input = this.form.querySelector(`[name="${name}"]`);
      return input ? this.validateOne(name, input) : true;
    });
  },

  async onSubmit(e) {
    e.preventDefault();

    // Privacy checkbox
    const privacy = document.getElementById('privacy');
    const privacyErr = document.getElementById('privacy-error');
    if (!privacy?.checked) {
      if (privacyErr) privacyErr.textContent = 'You must agree to the Privacy Policy.';
      return;
    } else {
      if (privacyErr) privacyErr.textContent = '';
    }

    if (!this.validateAll()) return;

    // Set loading state
    this.submitBtn.classList.add('btn--loading');
    this.submitBtn.disabled = true;

    const data = Object.fromEntries(new FormData(this.form));

    try {
      // Simulate API call (replace with real endpoint)
      await new Promise(res => setTimeout(res, 1500));
      Toast.show('Message sent! I\'ll get back to you within 24 hours. 🎉', 'success');
      this.form.reset();
      if (this.charCount) this.charCount.textContent = '0 / 500';
    } catch (err) {
      Toast.show('Something went wrong. Please try again or email me directly.', 'error');
    } finally {
      this.submitBtn.classList.remove('btn--loading');
      this.submitBtn.disabled = false;
    }
  }
};

window.ContactForm = ContactForm;
