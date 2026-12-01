@echo off
REM Rebuild goodPanda frontend (Windows, Docker Desktop must be running)
set "DIR=%USERPROFILE%\Downloads\goodPandaSELabV1\frontend"

cd /d "%DIR%" || (echo Folder not found: %DIR% & pause & exit /b 1)
docker compose down
docker compose up --build
pause
