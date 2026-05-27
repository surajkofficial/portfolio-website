@echo off
setlocal
cd /d "%~dp0"

echo.
echo ==========================================
echo   Growth Log Publisher
echo ==========================================
echo.
echo Step 1: Edit this file first:
echo content\WRITE_YOUR_BLOG_HERE.md
echo.
echo Step 2: Save the file.
echo.
pause

echo.
echo Adding your Growth Log to the website...
npm run new:post -- content/WRITE_YOUR_BLOG_HERE.md
if errorlevel 1 (
  echo.
  echo Something needs fixing above. Most common reason: this title was already posted.
  echo Change the title in content\WRITE_YOUR_BLOG_HERE.md and run this file again.
  pause
  exit /b 1
)

echo.
echo Checking that the website still builds...
npm run build
if errorlevel 1 (
  echo.
  echo Build failed. Please check the error above.
  pause
  exit /b 1
)

echo.
set /p publish="Publish this Growth Log online now? Type Y and press Enter: "
if /I "%publish%"=="Y" (
  git add data/articles.json content/WRITE_YOUR_BLOG_HERE.md public/growth-logs
  git commit -m "Add growth log"
  git push origin main
  echo.
  echo Done. Vercel will publish it online in a few minutes.
) else (
  echo.
  echo Not published yet. Your post was added locally only.
)

echo.
pause
