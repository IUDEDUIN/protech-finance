@echo off
cd /d "%~dp0backend"
echo Iniciando backend FastAPI en http://localhost:8000 ...
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
pause
