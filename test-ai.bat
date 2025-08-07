@echo off
chcp 65001 >nul
echo 🤖 Тестирование настоящего AI чата с Ollama...
echo.

echo 📦 Установка зависимостей...
cd /d "%~dp0"
call npm install
if errorlevel 1 (
    echo ❌ Ошибка установки frontend зависимостей
    pause
    exit /b 1
)

cd /d "%~dp0server"
call npm install
if errorlevel 1 (
    echo ❌ Ошибка установки backend зависимостей
    pause
    exit /b 1
)

echo.
echo 🚀 Запуск улучшенного AI чата...
echo.

echo 🔄 Запуск backend сервера...
start "AI Backend" cmd /k "cd /d "%~dp0server" && node index.js"

echo 🔄 Запуск frontend сервера...
start "AI Frontend" cmd /k "cd /d "%~dp0" && npm run dev"

echo.
echo ✅ Улучшенный AI чат запущен!
echo 🌐 Откройте: http://localhost:3000
echo.
echo 💡 Теперь используется НАСТОЯЩИЙ AI:
echo    - Ollama с локальными моделями
echo    - Генерация уникальных ответов
echo    - Понимание контекста и истории
echo    - Адаптация к стилю общения
echo.
echo 🧪 Попробуйте:
echo    - "Привет" → персонализированное приветствие
echo    - "Как дела?" → заботливый ответ
echo    - "Ты красивая" → благодарность
echo    - "Я устал" → поддержка
echo    - "Что ты думаешь о..." → философский ответ
echo.
pause
