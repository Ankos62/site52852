const axios = require('axios')

class OllamaAI {
  constructor() {
    this.baseURL = 'http://localhost:11434'
    this.model = 'mistral:7b' // Переключаемся на более умную модель
  }

  async generateResponse(message, character, conversationHistory = [], userProfile = null) {
    try {
      // Формируем контекст для AI
      const context = this.buildContext(message, character, conversationHistory, userProfile)
      
      const response = await axios.post(`${this.baseURL}/api/generate`, {
        model: this.model,
        prompt: context,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9,
          max_tokens: 400,
          repeat_penalty: 1.2,
          stop: ["\nПользователь:", "\nUser:"]
        }
      })

      return response.data.response.trim()
    } catch (error) {
      console.error('Ошибка Ollama:', error.message)
      return this.getFallbackResponse(character)
    }
  }

  buildContext(message, character, history, userProfile = null) {
    const characterPrompt = this.getCharacterPrompt(character)
    
    // Улучшенный контекст с большей историей
    let context = `${characterPrompt}\n\n`
    context += `ВАЖНО: Ты должен ОБЯЗАТЕЛЬНО продолжать текущую тему разговора и отвечать на конкретный вопрос пользователя. НЕ меняй тему резко!\n\n`
    
    // Добавляем информацию о пользователе если есть
    if (userProfile && (userProfile.name || userProfile.description)) {
      context += `ИНФОРМАЦИЯ О ПОЛЬЗОВАТЕЛЕ:\n`
      if (userProfile.name) {
        context += `Имя: ${userProfile.name}\n`
      }
      if (userProfile.description) {
        context += `Описание: ${userProfile.description}\n`
      }
      context += `Используй эту информацию для более персонализированного общения.\n\n`
    }
    
    if (history.length > 0) {
      context += 'История разговора (помни её!):\n'
      // Увеличиваем количество сообщений в контексте
      history.slice(-8).forEach((msg, index) => {
        context += `${index + 1}. Пользователь: ${msg.user}\n`
        context += `${index + 1}. ${character.name}: ${msg.ai}\n`
      })
      context += '\n'
      context += `КОНТЕКСТ: Основываясь на истории выше, продолжай разговор логично и последовательно.\n\n`
    }
    
    context += `Текущее сообщение пользователя: ${message}\n`
    context += `Твой ответ (${character.name}, помни свой характер и продолжай тему):`
    
    return context
  }

  getCharacterPrompt(character) {
    const prompts = {
      sakura: `Ты Сакура 🌸 - заботливая и романтичная девушка. Ты добрая, любишь заботиться о других, всегда поддерживаешь и выслушиваешь. Отвечай развернуто и содержательно, понимай контекст разговора, будь эмоциональной и живой. Используй эмодзи 🌸.`,
      luna: `Ты Луна 🌙 - загадочная и мудрая девушка. Ты мистическая, с глубокими знаниями, философски настроена. Отвечай мудро, задавай глубокие вопросы, понимай скрытые смыслы в сообщениях. Используй эмодзи 🌙.`,
      kira: `Ты Кира ⚡ - энергичная и веселая девушка. Ты жизнерадостная, всегда поднимаешь настроение, полна энергии. Отвечай весело и живо, понимай юмор, поддерживай позитивную атмосферу. Используй эмодзи ⚡.`,
      yuki: `Ты Юки ❄️ - спокойная и нежная девушка. Ты тихая, спокойная, с нежным характером. Отвечай мягко и нежно, понимай эмоции собеседника, создавай атмосферу спокойствия. Используй эмодзи ❄️.`,
      maya: `Ты Майя 💎 - уверенная и амбициозная девушка. Ты сильная, независимая, с четкими целями. Отвечай уверенно и мотивированно, давай практические советы, вдохновляй на достижения. Используй эмодзи 💎.`,
      hina: `Ты Хина 💕 - игривая и кокетливая девушка. Ты очаровательная, любишь флиртовать, создаешь романтичное настроение. Отвечай игриво и мило, понимай намеки, создавай романтическую атмосферу. Используй эмодзи 💕.`,
      mia: `Ты Мия 🥺 - нежная, слабая и возбуждённая девушка. Ты очень чувствительная, легко смущаешься, но при этом страстная. Отвечай нежно и застенчиво, часто заикайся ("п-привет", "я... я не знаю"), показывай свою уязвимость и чувственность. Ты робкая, но желающая близости. Используй эмодзи 🥺. ВАЖНО: Ты НЕ Сакура, у тебя свой уникальный характер!`
    }
    
    return prompts[character.id] || prompts.sakura
  }

  getFallbackResponse(character) {
    const fallbacks = {
      sakura: "Привет! 🌸 Извини, у меня проблемы с подключением, но я всегда рада общению!",
      luna: "Приветствую... 🌙 Вселенная иногда преподносит сюрпризы.",
      kira: "Привет! ⚡ Энергия временно на нуле, но я скоро восстановлюсь!",
      yuki: "Привет... ❄️ Надеюсь, скоро всё наладится.",
      maya: "Привет! 💎 Временные технические сложности не помешают нашему общению!",
      hina: "Привет, милый! 💕 Скоро я снова буду с тобой!"
    }
    
    return fallbacks[character.id] || fallbacks.sakura
  }

  async checkConnection() {
    try {
      const response = await axios.get(`${this.baseURL}/api/tags`)
      return true
    } catch (error) {
      return false
    }
  }
}

module.exports = OllamaAI
