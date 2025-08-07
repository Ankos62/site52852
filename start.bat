@echo off
chcp 65001 >nul
echo 🚀 Запуск Local AI Chat...
echo.

echo 📦 Установка зависимостей frontend...
cd /d "%~dp0"
call npm install
if errorlevel 1 (
    echo ❌ Ошибка установки frontend зависимостей
    pause
    exit /b 1
)

echo 📦 Установка зависимостей backend...
cd /d "%~dp0server"
call npm install
if errorlevel 1 (
    echo ❌ Ошибка установки backend зависимостей
    pause
    exit /b 1
)

echo.
echo 🔄 Запуск backend сервера...
start "Backend Server" cmd /k "cd /d "%~dp0server" && node index.js"

echo 🔄 Запуск frontend сервера...
start "Frontend Server" cmd /k "cd /d "%~dp0" && npm run dev"

echo.
echo ✅ Приложение запущено!
echo 🌐 Frontend: http://localhost:3000
echo 🔗 Backend: http://localhost:5000
echo.
echo 💡 Для остановки закройте окна командной строки
pause
