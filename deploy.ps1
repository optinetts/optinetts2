# Optinetts Website Deployment Script for Windows PowerShell
# This script sets up the repository and pushes to GitHub

Write-Host "🚀 Setting up Optinetts website for deployment..." -ForegroundColor Green

# Check if git is initialized
if (-Not (Test-Path ".git")) {
    Write-Host "📁 Initializing Git repository..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Add all files
Write-Host "📝 Adding files to git..." -ForegroundColor Yellow
git add .

# Commit changes
Write-Host "💾 Committing changes..." -ForegroundColor Yellow
git commit -m "Deploy Optinetts website with GitHub Pages setup - Add GitHub Actions workflow for automatic deployment - Configure Vite for production builds - Add CNAME file for custom domain (optinetts.com) - Update README with deployment instructions - Remove all lovable references - Implement new Optinetts branding"

# Check if remote origin exists
$remotes = git remote
if ($remotes -notcontains "origin") {
    Write-Host "🔗 Adding GitHub remote..." -ForegroundColor Yellow
    git remote add origin https://github.com/optinetts/optinetts2.git
}

# Push to GitHub
Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host "✅ Deployment setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Your website will be available at:" -ForegroundColor Cyan
Write-Host "   - GitHub Pages: https://optinetts.github.io/optinetts2" -ForegroundColor White
Write-Host "   - Custom Domain: https://optinetts.com (after DNS setup)" -ForegroundColor White
Write-Host ""
Write-Host "🔧 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Go to https://github.com/optinetts/optinetts2/settings/pages" -ForegroundColor White
Write-Host "   2. Set Source to 'Deploy from a branch'" -ForegroundColor White
Write-Host "   3. Select 'gh-pages' branch" -ForegroundColor White
Write-Host "   4. Set custom domain to 'optinetts.com'" -ForegroundColor White
Write-Host "   5. Configure DNS settings with your domain provider" -ForegroundColor White