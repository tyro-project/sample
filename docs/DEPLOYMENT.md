# Deployment Guide

## GitHub Pages
1. Push your code to a GitHub repository.
2. Go to Settings → Pages.
3. Set Source to `main` branch, `/ (root)`.
4. Your site will be live at `https://yourusername.github.io/repo-name`.

## Netlify (Recommended)
1. Create account at netlify.com.
2. Click "Add new site" → "Import from Git".
3. Connect your GitHub repository.
4. Build command: leave empty (static site).
5. Publish directory: `.` (root).
6. Click Deploy.

Custom domain: Settings → Domain management → Add custom domain.

## Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project root.
3. Follow the prompts.
4. Custom domain: vercel.com → project → Settings → Domains.

## Contact Form Backend
The contact form currently simulates a POST. To make it functional:
1. Create an account on EmailJS, Formspree, or build your own Node.js endpoint.
2. Update `ContactForm.onSubmit()` in `js/components/contact-form.js` to call your endpoint.
3. Replace the `await new Promise(...)` mock with a real `post()` call.
