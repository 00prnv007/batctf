# Check if git is available
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Git is not installed or not in your PATH." -ForegroundColor Red
    Write-Host "Please install Git from https://git-scm.com/ and try again."
    Read-Host "Press Enter to exit..."
    exit 1
}

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "Adding files..." -ForegroundColor Green
git add .

Write-Host "Committing files..." -ForegroundColor Green
git commit -m "first commit"

Write-Host "Renaming branch to main..." -ForegroundColor Green
git branch -M main

Write-Host "Adding remote origin..." -ForegroundColor Green
git remote add origin https://github.com/00prnv007/batctf.git

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git push -u origin main

Write-Host "Done! If there were errors above, please fix them and try again." -ForegroundColor Cyan
Read-Host "Press Enter to exit..."
