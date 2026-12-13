@echo off
cd /d "%~dp0"
echo [1/3] Installing packages...
call npm install
if errorlevel 1 (echo npm install FAILED & pause & exit /b 1)
echo [2/3] Checking TypeScript...
call npm run typecheck
if errorlevel 1 (echo TypeScript FAILED & pause & exit /b 1)
echo [3/3] Production build...
call npm run build
if errorlevel 1 (echo BUILD FAILED & pause & exit /b 1)
echo All checks passed.
pause
