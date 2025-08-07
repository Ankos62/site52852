const express = require('express')
const cors = require('cors')
const winston = require('winston')
const path = require('path')
const fs = require('fs-extra')
const OllamaAI = require('./ai-integration')

const app = express()
const PORT = process.env.PORT || 5000

// Настройка логирования
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'ai-chat-server' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
})

// Создаем папки
const logsDir = path.join(__dirname, 'logs')
const uploadsDir = path.join(__dirname, 'uploads')

;[logsDir, uploadsDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
})

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Логирование запросов
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    body: req.body
  })
  next()
})

// Настоящий AI с Ollama
const conversationHistory = new Map() // Хранит историю разговоров для каждого пользователя
const ollamaAI = new OllamaAI()

const generateAIResponse = async (message, character, userId = 'default') => {
  logger.info('Генерация настоящего AI ответа', { message, character, userId })
  
  // Получаем или создаем историю разговора
  if (!conversationHistory.has(userId)) {
    conversationHistory.set(userId, [])
  }
  const history = conversationHistory.get(userId)
  
  try {
    // Проверяем подключение к Ollama
    const isConnected = await ollamaAI.checkConnection()
    if (!isConnected) {
      logger.warn('Ollama не подключен, используем fallback')
      return getFallbackResponse(character)
    }
    
    // Генерируем ответ через настоящий AI с профилем пользователя
    const response = await ollamaAI.generateResponse(message, character, history, userProfile)
    
    // Сохраняем в историю
    history.push({
      user: message,
      ai: response,
      timestamp: new Date()
    })
    
    // Ограничиваем историю (последние 10 сообщений)
    if (history.length > 10) {
      history.shift()
    }
    
    logger.info('Настоящий AI ответ сгенерирован', { 
      response, 
      historyLength: history.length 
    })
    
    return response
  } catch (error) {
    logger.error('Ошибка AI генерации:', error)
    return getFallbackResponse(character)
  }
}

const getFallbackResponse = (character) => {
  const fallbacks = {
    sakura: "Привет! 🌸 Извини, у меня проблемы с подключением, но я всегда рада общению!",
    luna: "Приветствую... 🌙 Вселенная иногда преподносит сюрпризы.",
    kira: "Привет! ⚡ Энергия временно на нуле, но я скоро восстановлюсь!",
    yuki: "Привет... ❄️ Надеюсь, скоро всё наладится.",
    maya: "Привет! 💎 Временные технические сложности не помешают нашему общению!",
    hina: "Привет, милый! 💕 Скоро я снова буду с тобой!",
    mia: "П-привет... 🥺 Извини, что что-то не так... Я немного волнуюсь..."
  }
  
  return fallbacks[character.id] || fallbacks.sakura
}

// API Routes

// Тест подключения
app.get('/api/health', (req, res) => {
  logger.info('Health check запрос')
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Local AI Chat Server',
    version: '1.0.0'
  })
})

// Чат API
app.post('/api/chat', async (req, res) => {
  try {
    const { message, characterId, character, userId, userProfile } = req.body
    
    logger.info('Получен запрос чата', { message, characterId, character, userId })
    
    if (!message) {
      logger.warn('Пустое сообщение')
      return res.status(400).json({ error: 'Сообщение обязательно' })
    }

    // Имитация задержки для реалистичности
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const response = await generateAIResponse(message, character, userId)
    
    logger.info('Ответ отправлен', { response })
    
    res.json({
      success: true,
      response: response,
      characterId: characterId,
      timestamp: new Date().toISOString()
    })
    
  } catch (error) {
    logger.error('Ошибка в чате', { error: error.message, stack: error.stack })
    res.status(500).json({ 
      error: 'Ошибка обработки сообщения',
      details: error.message 
    })
  }
})

// Генерация изображений (заглушка)
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt, characterId } = req.body
    
    logger.info('Запрос генерации изображения', { prompt, characterId })
    
    // Имитация генерации изображения
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const imageUrl = `https://via.placeholder.com/400x600/667eea/ffffff?text=${encodeURIComponent(prompt)}`
    
    logger.info('Изображение сгенерировано', { imageUrl })
    
    res.json({
      success: true,
      imageUrl: imageUrl,
      prompt: prompt
    })
    
  } catch (error) {
    logger.error('Ошибка генерации изображения', { error: error.message })
    res.status(500).json({ error: 'Ошибка генерации изображения' })
  }
})

// Получение информации о персонажах
app.get('/api/characters', (req, res) => {
  logger.info('Запрос информации о персонажах')
  
  const characters = [
    {
      id: 'sakura',
      name: 'Сакура',
      avatar: '🌸',
      personality: 'Заботливая и романтичная',
      description: 'Добрая девушка, которая любит заботиться о других.'
    },
    {
      id: 'luna',
      name: 'Луна',
      avatar: '🌙',
      personality: 'Загадочная и мудрая',
      description: 'Мистическая девушка с глубокими знаниями.'
    },
    {
      id: 'kira',
      name: 'Кира',
      avatar: '⚡',
      personality: 'Энергичная и веселая',
      description: 'Жизнерадостная девушка, которая всегда поднимет настроение.'
    },
    {
      id: 'yuki',
      name: 'Юки',
      avatar: '❄️',
      personality: 'Спокойная и нежная',
      description: 'Тихая и спокойная девушка с нежным характером.'
    },
    {
      id: 'maya',
      name: 'Майя',
      avatar: '💎',
      personality: 'Уверенная и амбициозная',
      description: 'Сильная и независимая девушка с четкими целями.'
    },
            {
          id: 'hina',
          name: 'Хина',
          avatar: '💕',
          personality: 'Игривая и кокетливая',
          description: 'Очаровательная девушка, которая любит флиртовать.'
        },
        {
          id: 'mia',
          name: 'Мия',
          avatar: '🥺',
          personality: 'Нежная, слабая и возбуждённая',
          description: 'Чувствительная девушка, которая легко смущается.'
        }
  ]
  
  res.json({ characters })
})

// Обработка ошибок
app.use((error, req, res, next) => {
  logger.error('Необработанная ошибка', { 
    error: error.message, 
    stack: error.stack,
    url: req.url,
    method: req.method
  })
  
  res.status(500).json({ 
    error: 'Внутренняя ошибка сервера',
    message: error.message
  })
})

// 404 обработчик
app.use('*', (req, res) => {
  logger.warn('404 - маршрут не найден', { url: req.originalUrl })
  res.status(404).json({ error: 'Маршрут не найден' })
})

// Запуск сервера
app.listen(PORT, () => {
  logger.info(`🚀 Local AI Chat сервер запущен на порту ${PORT}`)
  logger.info(`📁 Логи сохраняются в: ${logsDir}`)
  logger.info(`🌐 API доступен по адресу: http://localhost:${PORT}/api`)
  logger.info(`🔗 Health check: http://localhost:${PORT}/api/health`)
})
