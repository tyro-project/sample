# 🚀 Personal Portfolio Website

> A professional, fully responsive personal portfolio — built with semantic HTML5, modern CSS3 (custom properties, Grid, Flexbox), and vanilla JavaScript. Zero frameworks required.

## ✨ Features

- **Dark / Light mode** — persisted to localStorage, respects system preference
- **Typewriter hero** — cycling phrases with configurable speed
- **Particle background** — lightweight canvas animation
- **Scroll reveal** — IntersectionObserver-powered entrance animations
- **Animated counters** — stats count up on scroll
- **Skill grid + progress bars** — filterable by category, animated on reveal
- **Project grid + modal** — filterable by technology, full detail modal
- **Timeline** — zigzag professional journey layout
- **Testimonial slider** — auto-cycling with dot navigation and pause on hover
- **Contact form** — full client-side validation, char count, loading state, toast feedback
- **Scroll progress bar** — top-of-page reading indicator
- **Scroll-to-top button** — appears after 400px scroll
- **Sticky navbar** — highlights active section, mobile hamburger menu
- **Keyboard accessible** — focus management, ARIA labels, skip-link
- **Reduced motion** — all animations respect `prefers-reduced-motion`
- **Responsive** — mobile-first, tested at 320px → 1440px

## 📁 Project Structure

\`\`\`
portfolio-website/
├── index.html                    # Main single-page app
├── pages/
│   ├── privacy.html
│   ├── terms.html
│   └── blog.html
├── styles/
│   ├── base/                     # Reset, variables, typography, global
│   ├── themes/                   # dark.css + light.css
│   ├── utilities/                # Animations, helpers, responsive
│   ├── components/               # Buttons, cards, modal, toast, etc.
│   └── sections/                 # Navbar, hero, about, skills, projects…
├── js/
│   ├── utils/                    # dom, storage, debounce, throttle, observer, fetcher, format
│   ├── validators/               # form-validator
│   ├── animations/               # typewriter, counter, particles, reveal
│   ├── handlers/                 # theme, navbar, scroll
│   └── components/               # skills-grid, projects-grid, timeline, testimonials, contact-form, toast
├── data/
│   ├── skills.js
│   ├── projects.js
│   ├── timeline.js
│   └── testimonials.js
├── assets/
│   ├── icons/                    # SVG icons + favicon
│   └── images/                   # Project screenshots, avatars
├── config/
│   └── site.js                   # Global configuration
└── docs/                         # Developer documentation
\`\`\`

## 🛠 Getting Started

\`\`\`bash
# Clone
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website

# Serve locally (any static server works)
npx serve .
# or
python3 -m http.server 8080
\`\`\`

Open `http://localhost:8080` in your browser.

## 🎨 Customisation

All personal data lives in `data/` files and `config/site.js` — no hunting through HTML:

| File | What to edit |
|------|-------------|
| `data/skills.js` | Your skills and proficiency levels |
| `data/projects.js` | Project titles, descriptions, links, screenshots |
| `data/timeline.js` | Work history, education, milestones |
| `data/testimonials.js` | Client quotes |
| `config/site.js` | Name, email, social links, theme |

## 📦 Deployment

| Platform | Command |
|----------|---------|
| **GitHub Pages** | Push to `main` branch, enable Pages in repo settings |
| **Netlify** | Drag & drop the project folder or connect GitHub repo |
| **Vercel** | `vercel --prod` |

## 🧪 Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 📄 License

MIT — free to use and adapt for your own portfolio.
