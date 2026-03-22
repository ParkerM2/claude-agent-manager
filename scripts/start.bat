@echo off
SET SCRIPT_DIR=%~dp0
SET DASHBOARD_DIR=%SCRIPT_DIR%..\dashboard
IF NOT EXIST "%DASHBOARD_DIR%\node_modules" (
  echo Installing dashboard dependencies...
  npm install --prefix "%DASHBOARD_DIR%"
)
npm run dev --prefix "%DASHBOARD_DIR%"
