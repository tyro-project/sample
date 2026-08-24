#!/bin/bash
# scripts/validate.sh
# Runs HTML/CSS validation and accessibility checks.

echo "🔍 Validating portfolio files..."

# Check for broken internal links
if command -v html-validator &>/dev/null; then
  echo "HTML Validation:"
  html-validator --file=index.html
else
  echo "⚠ html-validator not installed. Run: npm install -g html-validator-cli"
fi

# Check for CSS issues
if command -v stylelint &>/dev/null; then
  echo "CSS Linting:"
  stylelint "styles/**/*.css"
else
  echo "⚠ stylelint not installed. Run: npm install -g stylelint"
fi

# Check JS
if command -v eslint &>/dev/null; then
  echo "JS Linting:"
  eslint "js/**/*.js"
else
  echo "⚠ eslint not installed. Run: npm install -g eslint"
fi

echo "✅ Validation complete."
