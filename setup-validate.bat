@echo off
REM Setup Validation Script for SanchAI Analytics

echo.
echo ============================================
echo SanchAI Analytics - Setup Validator
echo ============================================
echo.

echo Checking project structure...
echo.

REM Check backend files
echo [Backend]
if exist "backend\app\main.py" (
    echo ✓ main.py
) else (
    echo ✗ main.py - MISSING
)

if exist "backend\app\agent.py" (
    echo ✓ agent.py
) else (
    echo ✗ agent.py - MISSING
)

if exist "backend\app\schemas.py" (
    echo ✓ schemas.py
) else (
    echo ✗ schemas.py - MISSING
)

if exist "backend\app\config.py" (
    echo ✓ config.py
) else (
    echo ✗ config.py - MISSING
)

if exist "backend\app\tools\weather_tool.py" (
    echo ✓ weather_tool.py
) else (
    echo ✗ weather_tool.py - MISSING
)

if exist "backend\requirements.txt" (
    echo ✓ requirements.txt
) else (
    echo ✗ requirements.txt - MISSING
)

if exist "backend\.env.example" (
    echo ✓ .env.example
) else (
    echo ✗ .env.example - MISSING
)

echo.
echo [Frontend]

if exist "frontend\src\App.jsx" (
    echo ✓ App.jsx
) else (
    echo ✗ App.jsx - MISSING
)

if exist "frontend\src\main.jsx" (
    echo ✓ main.jsx
) else (
    echo ✗ main.jsx - MISSING
)

if exist "frontend\src\api.js" (
    echo ✓ api.js
) else (
    echo ✗ api.js - MISSING
)

if exist "frontend\src\App.css" (
    echo ✓ App.css
) else (
    echo ✗ App.css - MISSING
)

if exist "frontend\package.json" (
    echo ✓ package.json
) else (
    echo ✗ package.json - MISSING
)

if exist "frontend\vite.config.js" (
    echo ✓ vite.config.js
) else (
    echo ✗ vite.config.js - MISSING
)

if exist "frontend\index.html" (
    echo ✓ index.html
) else (
    echo ✗ index.html - MISSING
)

echo.
echo [Documentation]

if exist "README.md" (
    echo ✓ README.md
) else (
    echo ✗ README.md - MISSING
)

if exist "QUICKSTART.md" (
    echo ✓ QUICKSTART.md
) else (
    echo ✗ QUICKSTART.md - MISSING
)

echo.
echo ============================================
echo ✓ Project structure validation complete!
echo ============================================
echo.
echo Next steps:
echo 1. Add API keys to backend\.env
echo 2. Run: pip install -r backend\requirements.txt
echo 3. Run: cd frontend ^&^& npm install
echo 4. Start backend: uvicorn app.main:app --reload
echo 5. Start frontend: npm run dev
echo.
pause
