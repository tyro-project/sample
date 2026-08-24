# Customization Guide

## Personal Information
Edit `config/site.js` to update name, contact details, and social links.

## Skills
Edit `data/skills.js`. Each skill has:
- `id`       — unique slug
- `name`     — display name
- `category` — one of: frontend | backend | tools | design
- `level`    — Expert | Advanced | Intermediate | Beginner
- `percent`  — 0–100 (used in progress bars)
- `icon`     — path to SVG icon in assets/icons/

## Projects
Edit `data/projects.js`. Each project has:
- `id`, `title`, `subtitle`, `description`, `longDescription`
- `image`    — path to screenshot in assets/images/projects/
- `tags`     — array of tech name strings
- `category` — array of: react | node | fullstack | api
- `liveUrl`, `githubUrl`
- `featured` — boolean (future use)
- `year`
- `highlights` — array of 3–5 key achievement strings

## Colors
Override in `styles/base/variables.css`:
\`\`\`css
:root {
  --clr-accent: #YOUR_COLOR;
}
\`\`\`

## Fonts
Replace the Google Fonts import in `styles/base/typography.css` and update `--font-display` / `--font-body` variables.
