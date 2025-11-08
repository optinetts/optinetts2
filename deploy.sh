#!/bin/bash

# Optinetts Website Deployment Script
# This script sets up the repository and pushes to GitHub

echo "🚀 Setting up Optinetts website for deployment..."

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git branch -M main
fi

# Add all files
echo "📝 Adding files to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Deploy Optinetts website with GitHub Pages setup

- Add GitHub Actions workflow for automatic deployment
- Configure Vite for production builds
- Add CNAME file for custom domain (optinetts.com)
- Update README with deployment instructions
- Remove all lovable references
- Implement new Optinetts branding"

# Add remote origin if not exists
if ! git remote | grep -q origin; then
    echo "🔗 Adding GitHub remote..."
    git remote add origin https://github.com/optinetts/optinetts2.git
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin main

echo "✅ Deployment setup complete!"
echo ""
echo "🌐 Your website will be available at:"
echo "   - GitHub Pages: https://optinetts.github.io/optinetts2"
echo "   - Custom Domain: https://optinetts.com (after DNS setup)"
echo ""
echo "🔧 Next steps:"
echo "   1. Go to https://github.com/optinetts/optinetts2/settings/pages"
echo "   2. Set Source to 'Deploy from a branch'"
echo "   3. Select 'gh-pages' branch"
echo "   4. Set custom domain to 'optinetts.com'"
echo "   5. Configure DNS settings with your domain provider"