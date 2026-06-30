@echo off
REM Lance l'interface chat TechCorp en une commande
cd /d "%~dp0"
echo === TechCorp DEV WEB — Chat Interface ===
if not exist .venv (
    echo Creation de l'environnement virtuel...
    python -m venv .venv
)
call .venv\Scripts\activate.bat
pip install -q -r requirements.txt
echo.
echo Interface disponible sur http://localhost:8501
streamlit run app.py --server.headless true
