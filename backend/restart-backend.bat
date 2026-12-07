@echo off
REM Rebuild goodPanda backend (Windows, Docker Desktop must be running)

docker compose down
docker compose up --build
pause
