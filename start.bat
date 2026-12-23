@echo off
REM Fullstack Todo App - single-click start (Windows). Double-click this file.
REM Needs Docker Desktop installed and running. First run builds the image (slow), later runs are fast.
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
  echo Docker nahi chal raha. Pehle Docker Desktop start karo, phir dobara double-click karo.
  pause
  exit /b 1
)
if not exist auth.db type nul > auth.db
echo.
echo App yahan khulega: http://localhost:3000  (API: http://localhost:8000)
echo Band karne ke liye is window me Ctrl+C dabao, phir: docker compose down
echo.
docker compose up --build
pause
