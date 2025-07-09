#!/bin/bash

echo "Starting Frontend Framework Development Server..."
echo ""
echo "This will start a local server to run the framework examples."
echo "The server will be available at: http://localhost:8000"
echo ""
echo "Examples:"
echo "- TODO App: http://localhost:8000/example/todo-app.html"
echo "- Simple Counter: http://localhost:8000/example/example.html"
echo ""
echo "Press Ctrl+C to stop the server."
echo ""

# Try Python first
if command -v python3 &> /dev/null; then
    echo "Starting Python server..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Starting Python server..."
    python -m http.server 8000
elif command -v node &> /dev/null; then
    echo "Starting Node.js server..."
    npx http-server -p 8000
elif command -v php &> /dev/null; then
    echo "Starting PHP server..."
    php -S localhost:8000
else
    echo "No server found. Please install one of:"
    echo "- Python: https://python.org"
    echo "- Node.js: https://nodejs.org"
    echo "- PHP: https://php.net"
    echo ""
    echo "Or manually start a server in this directory."
    read -p "Press Enter to continue..."
fi 