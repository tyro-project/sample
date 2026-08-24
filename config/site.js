/**
 * config/site.js
 * Site-wide configuration constants.
 */
const SITE_CONFIG = {
  name:        'Alex Rivera',
  title:       'Alex Rivera | Web Developer',
  tagline:     'Building the web, one component at a time.',
  description: 'Full-Stack Web Developer building modern, responsive, and accessible digital experiences.',
  url:         'https://alexrivera.dev',
  email:       'alex@alexrivera.dev',
  phone:       '+14155551234',
  location:    'San Francisco, CA',
  social: {
    github:   'https://github.com/alexrivera',
    linkedin: 'https://linkedin.com/in/alexrivera',
    twitter:  'https://twitter.com/alexrivera_dev',
  },
  theme: {
    default: 'dark',
    accentColor: '#6C63FF',
  },
  analytics: {
    enabled:  false,
    provider: 'plausible',
    domain:   'alexrivera.dev',
  },
  contact: {
    endpoint: '/api/contact',
    maxMessageLength: 500,
  },
};

window.SITE_CONFIG = SITE_CONFIG;
