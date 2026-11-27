#!/bin/zsh
# Publish albertamesh.ca: commit, push to GitHub, then deploy the live site.
# Usage: ./publish.sh "Describe what you changed"

PROJECT_DIR="$HOME/GitHub/MeshCore-Alberta"
MESSAGE="${1:-Update site content}"

cd "$PROJECT_DIR" || { echo "Error: project folder not found at $PROJECT_DIR"; exit 1; }
source .venv/bin/activate || { echo "Error: .venv not found"; exit 1; }

echo "Checking the site builds cleanly..."
mkdocs build --strict --quiet -d /tmp/albertamesh-check || { echo "Build failed. Nothing was published."; exit 1; }

echo "Saving changes..."
git add -A
git commit -m "$MESSAGE" || echo "Nothing new to commit."

echo "Pushing to GitHub..."
git push origin main || { echo "Push failed. The live site was not updated."; exit 1; }

echo "Deploying the live site..."
mkdocs gh-deploy || { echo "Deploy failed."; exit 1; }

echo ""
echo "Done. Check https://albertamesh.ca in a minute or two."
