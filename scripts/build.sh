#!/bin/bash
# scripts/build.sh
# Simple pre-deployment build script.
# Minifies HTML, CSS, and JS if the required tools are installed.

set -e
echo "🔨 Building portfolio for production..."

# Install minifiers if not present
if ! command -v html-minifier-terser &>/dev/null; then
  echo "📦 Installing html-minifier-terser..."
  npm install -g html-minifier-terser
fi

if ! command -v cleancss &>/dev/null; then
  echo "📦 Installing clean-css-cli..."
  npm install -g clean-css-cli
fi

if ! command -v terser &>/dev/null; then
  echo "📦 Installing terser..."
  npm install -g terser
fi

mkdir -p dist/styles dist/js dist/data dist/config dist/assets dist/pages

# Copy assets (images, icons)
cp -r assets dist/

# Minify CSS
for css_file in styles/**/*.css; do
  dest="dist/$css_file"
  mkdir -p "$(dirname "$dest")"
  cleancss -o "$dest" "$css_file"
done

# Minify JS
for js_file in js/**/*.js data/*.js config/*.js; do
  dest="dist/$js_file"
  mkdir -p "$(dirname "$dest")"
  terser "$js_file" --compress --mangle -o "$dest"
done

# Minify HTML
html-minifier-terser --collapse-whitespace --remove-comments --minify-css true --minify-js true -o dist/index.html index.html

# Copy pages
for page in pages/*.html; do
  html-minifier-terser --collapse-whitespace --remove-comments -o "dist/$page" "$page"
done

# Copy config files
cp -r config dist/

echo "✅ Build complete! Output in dist/"
echo "🚀 Deploy the dist/ folder to your hosting provider."
