@echo off
REM ===========================================================================
REM  Deploy the portfolio to GitHub Pages.
REM
REM  First run: a browser window opens for a one time GitHub login.
REM  After that it is silent, so this doubles as the update script.
REM
REM  Prerequisite, one time only: the repo must exist on GitHub, named exactly
REM      NikhilBansal28.github.io
REM  Create it here (already pre-filled):
REM      https://github.com/new?name=NikhilBansal28.github.io^&visibility=public
REM  Do NOT tick "Add a README" or add a .gitignore or licence.
REM ===========================================================================

setlocal
cd /d "%~dp0"

echo.
echo === Staging changes ===
git add -A

echo.
echo === Committing (skipped if nothing changed) ===
git diff --cached --quiet && (
  echo    nothing new to commit
) || (
  git commit -m "Update portfolio"
)

echo.
echo === Pushing to GitHub ===
echo    A browser login may open. Complete it and this will continue.
git push -u origin main
if errorlevel 1 (
  echo.
  echo *** Push failed. ***
  echo.
  echo   If it said "Repository not found", the repo does not exist yet.
  echo   Create it first at:
  echo     https://github.com/new?name=NikhilBansal28.github.io^&visibility=public
  echo.
  echo   If it said "Authentication failed", run this and try again:
  echo     git credential-manager github login
  echo.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo   Pushed. GitHub Pages builds in about 1 to 2 minutes.
echo   Live at: https://nikhilbansal28.github.io
echo ============================================================
echo.
pause
