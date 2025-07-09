@echo off
echo Starting Frontend Framework Development Server...
echo.
echo This will start a local server to run the framework examples.
echo The server will be available at: http://localhost:8000
echo.
echo Examples:
echo - TODO App: http://localhost:8000/example/todo-app.html
echo - Simple Counter: http://localhost:8000/example/example.html
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Try Python first
python -m http.server 8000 2>nul
if %errorlevel% neq 0 (
    echo Python not found, trying Node.js...
    npx http-server -p 8000 2>nul
    if %errorlevel% neq 0 (
        echo Node.js not found, trying PHP...
        php -S localhost:8000 2>nul
        if %errorlevel% neq 0 (
            echo No server found. Please install one of:
            echo - Python: https://python.org
            echo - Node.js: https://nodejs.org
            echo - PHP: https://php.net
            echo.
            echo Or manually start a server in this directory.
            pause
        )
    )
) 