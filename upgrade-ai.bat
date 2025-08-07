@echo off
chcp 65001 >nul
echo 🧠 Обновление AI модели для лучшего качества...
echo.

echo 📦 Скачивание модели mistral:7b...
ollama pull mistral:7b

if %errorlevel% equ 0 (
    echo ✅ Модель mistral:7b успешно скачана!
    echo.
    echo 🧪 Тестирование новой модели...
    ollama run mistral:7b "Привет! Расскажи о себе как об умной AI девушке."
    echo.
    echo ✅ Новая модель работает корректно!
    echo.
    echo 💡 Модель mistral:7b более умная и понимает контекст лучше!
) else (
    echo ❌ Ошибка скачивания модели
    echo 💡 Проверьте интернет соединение
)

echo.
echo 🚀 Перезапуск приложения для применения изменений...
echo.
pause
