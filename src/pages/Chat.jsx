import React, { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Send, ArrowLeft, Heart, Image, Settings } from 'lucide-react'
import axios from 'axios'
import SettingsModal from '../components/SettingsModal'

const Chat = () => {
  const { characterId } = useParams()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [character, setCharacter] = useState(null)
  const [showSettings, setShowSettings] = useState(false)
  const messagesEndRef = useRef(null)

  const characters = {
    sakura: {
      name: 'Сакура',
      avatar: '🌸',
      personality: 'Заботливая и романтичная',
      description: 'Добрая девушка, которая любит заботиться о других.'
    },
    luna: {
      name: 'Луна',
      avatar: '🌙',
      personality: 'Загадочная и мудрая',
      description: 'Мистическая девушка с глубокими знаниями.'
    },
    kira: {
      name: 'Кира',
      avatar: '⚡',
      personality: 'Энергичная и веселая',
      description: 'Жизнерадостная девушка, которая всегда поднимет настроение.'
    },
    yuki: {
      name: 'Юки',
      avatar: '❄️',
      personality: 'Спокойная и нежная',
      description: 'Тихая и спокойная девушка с нежным характером.'
    },
    maya: {
      name: 'Майя',
      avatar: '💎',
      personality: 'Уверенная и амбициозная',
      description: 'Сильная и независимая девушка с четкими целями.'
    },
    hina: {
      name: 'Хина',
      avatar: '💕',
      personality: 'Игривая и кокетливая',
      description: 'Очаровательная девушка, которая любит флиртовать.'
    },
          mia: {
        name: 'Мия',
        avatar: '🥺',
        personality: 'Нежная, слабая и возбуждённая',
        description: 'Чувствительная девушка, которая легко смущается.'
      },
      default: {
        name: 'AI Помощник',
        avatar: '🤖',
        personality: 'Дружелюбный и полезный',
        description: 'Ваш персональный AI компаньон.'
      }
  }

  useEffect(() => {
    const currentCharacter = characters[characterId] || characters.default
    setCharacter(currentCharacter)
    
    // Приветственное сообщение
    setMessages([
      {
        id: 1,
        text: `Привет! Я ${currentCharacter.name} ${currentCharacter.avatar}\n\n${currentCharacter.description}\n\nКак дела?`,
        sender: 'ai',
        timestamp: new Date()
      }
    ])
  }, [characterId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      // Получаем профиль пользователя из localStorage
      const userName = localStorage.getItem('userName') || ''
      const userDescription = localStorage.getItem('userDescription') || ''
      const userProfile = { name: userName, description: userDescription }

      // Отправляем сообщение на backend с userId для отслеживания истории
      const response = await axios.post('/api/chat', {
        message: inputMessage,
        characterId: characterId,
        character: character,
        userId: `${characterId}_${Date.now()}`, // Уникальный ID для каждого разговора
        userProfile: userProfile
      })

      const aiMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error)
      
      // Fallback ответ
      const fallbackMessage = {
        id: Date.now() + 1,
        text: `Извините, у меня проблемы с подключением. Но я ${character.name} и всегда рада общению! ${character.avatar}`,
        sender: 'ai',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  if (!character) {
    return <div className="text-white text-center">Загрузка...</div>
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-600 via-blue-600 to-purple-800">
      {/* Заголовок чата */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-3xl">{character.avatar}</div>
            <div>
              <h2 className="text-xl font-bold text-white">{character.name}</h2>
              <p className="text-white/70 text-sm">{character.personality}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-white/70 hover:text-white transition-colors">
              <Image className="w-5 h-5" />
            </button>
                            <button className="p-2 text-white/70 hover:text-white transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setShowSettings(true)}
                  className="p-2 text-white/70 hover:text-white transition-colors"
                >
                  <Settings className="w-5 h-5" />
                </button>
          </div>
        </div>
      </div>

      {/* Сообщения */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-bubble flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'bg-white/20 backdrop-blur-md text-white'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.text}</div>
              <div className={`text-xs mt-2 ${
                message.sender === 'user' ? 'text-white/70' : 'text-white/50'
              }`}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {/* Индикатор печати */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-3">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Поле ввода */}
      <div className="bg-white/10 backdrop-blur-md border-t border-white/20 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Напишите сообщение..."
              className="w-full bg-white/20 backdrop-blur-md text-white placeholder-white/50 rounded-2xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows="1"
              disabled={isLoading}
            />
          </div>
          <button
            onClick={sendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="gradient-btn p-3 rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Модальное окно настроек */}
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)}
        characterId={characterId}
      />
    </div>
  )
}

export default Chat
