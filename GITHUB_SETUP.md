# GitHub Repository Setup Instructions

Your code has been committed locally. Follow these steps to push to GitHub:

## Option 1: Create Repository via GitHub Website

1. Go to https://github.com/new
2. Repository name: `austin-roofing-landing-page` (or any name you prefer)
3. Description: "High-converting landing page for Austin Roofing & Fencing contractor"
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Option 2: Use the commands below

After creating the repository on GitHub, run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

## If you need to set up Git credentials:

```bash
git config --global user.email "your.email@example.com"
git config --global user.name "Your Name"
```

