@echo off
chcp 65001 >nul
echo 🤖 Установка Ollama для настоящего AI...
echo.

echo 📦 Проверка наличия Ollama...
ollama --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Ollama уже установлен
) else (
    echo ❌ Ollama не найден
    echo.
    echo 📥 Скачивание Ollama...
    echo.
    echo 🔗 Скачайте Ollama с официального сайта:
    echo    https://ollama.ai/download
    echo.
    echo 📋 Или используйте команду:
    echo    winget install Ollama.Ollama
    echo.
    pause
    exit /b 1
)

echo.
echo 🚀 Запуск Ollama сервера...
start "Ollama Server" cmd /k "ollama serve"

echo.
echo ⏳ Ожидание запуска сервера...
timeout /t 5 /nobreak >nul

echo.
echo 📥 Скачивание AI модели...
echo.
echo 🧠 Доступные модели:
echo    - llama2:7b (рекомендуется, ~4GB)
echo    - mistral:7b (быстрая, ~4GB)
echo    - llama2:13b (качественная, ~8GB)
echo    - codellama:7b (для программирования)
echo.

set /p model="Введите название модели (например, llama2:7b): "

if "%model%"=="" set model=llama2:7b

echo.
echo 📥 Скачивание модели %model%...
ollama pull %model%

if %errorlevel% equ 0 (
    echo ✅ Модель %model% успешно скачана!
    echo.
    echo 🧪 Тестирование модели...
    ollama run %model% "Привет! Как дела?"
    echo.
    echo ✅ Модель работает корректно!
) else (
    echo ❌ Ошибка скачивания модели
    echo.
    echo 💡 Попробуйте другую модель или проверьте интернет
)

echo.
echo 🎉 Установка завершена!
echo.
echo 📋 Что делать дальше:
echo    1. Запустите test-ai.bat для тестирования
echo    2. Откройте http://localhost:3000
echo    3. Выберите персонажа и начните чат
echo.
echo 💡 Если AI не отвечает, проверьте:
echo    - Запущен ли Ollama сервер
echo    - Скачана ли модель
echo    - Достаточно ли оперативной памяти (минимум 8GB)
echo.
pause
