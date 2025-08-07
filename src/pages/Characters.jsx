import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, MessageCircle, Star } from 'lucide-react'

const Characters = () => {
  const [isAdult, setIsAdult] = useState(false)

  useEffect(() => {
    // Проверяем статус 18+ из localStorage
    const savedAdultStatus = localStorage.getItem('isAdult')
    setIsAdult(savedAdultStatus === 'true')
  }, [])

  const baseCharacters = [
    {
      id: 'sakura',
      name: 'Сакура',
      personality: 'Заботливая и романтичная',
      description: 'Добрая девушка, которая любит заботиться о других. Всегда поддержит и выслушает.',
      avatar: '🌸',
      tags: ['Романтичная', 'Заботливая', 'Поддерживающая'],
      popularity: 98
    },
    {
      id: 'luna',
      name: 'Луна',
      personality: 'Загадочная и мудрая',
      description: 'Мистическая девушка с глубокими знаниями. Поможет разобраться в сложных вопросах.',
      avatar: '🌙',
      tags: ['Мудрая', 'Загадочная', 'Интеллектуальная'],
      popularity: 95
    },
    {
      id: 'kira',
      name: 'Кира',
      personality: 'Энергичная и веселая',
      description: 'Жизнерадостная девушка, которая всегда поднимет настроение и зарядит позитивом.',
      avatar: '⚡',
      tags: ['Энергичная', 'Веселая', 'Позитивная'],
      popularity: 92
    },
    {
      id: 'yuki',
      name: 'Юки',
      personality: 'Спокойная и нежная',
      description: 'Тихая и спокойная девушка с нежным характером. Создаст атмосферу уюта и покоя.',
      avatar: '❄️',
      tags: ['Спокойная', 'Нежная', 'Уютная'],
      popularity: 89
    },
    {
      id: 'maya',
      name: 'Майя',
      personality: 'Уверенная и амбициозная',
      description: 'Сильная и независимая девушка с четкими целями. Поможет стать лучше и увереннее.',
      avatar: '💎',
      tags: ['Уверенная', 'Амбициозная', 'Мотивирующая'],
      popularity: 87
    },
    {
      id: 'hina',
      name: 'Хина',
      personality: 'Игривая и кокетливая',
      description: 'Очаровательная девушка, которая любит флиртовать и создавать романтичное настроение.',
      avatar: '💕',
      tags: ['Игривая', 'Кокетливая', 'Романтичная'],
      popularity: 94
    }
  ]

  const adultCharacters = [
    {
      id: 'mia',
      name: 'Мия',
      personality: 'Нежная, слабая и возбуждённая',
      description: 'Чувствительная девушка, которая легко смущается, но при этом страстная.',
      avatar: '🥺',
      tags: ['Нежная', 'Слабая', 'Возбуждённая'],
      popularity: 96
    }
  ]

  // Объединяем персонажей в зависимости от возраста
  const characters = isAdult ? [...baseCharacters, ...adultCharacters] : baseCharacters

  return (
    <div className="text-white">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Выберите своего AI компаньона</h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">
          Каждый персонаж имеет уникальную личность и характер. 
          Найдите того, кто подходит именно вам.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((character) => (
          <div
            key={character.id}
            className="character-card bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-all duration-300"
          >
            {/* Аватар и имя */}
            <div className="text-center mb-4">
              <div className="text-6xl mb-3">{character.avatar}</div>
              <h3 className="text-2xl font-bold mb-1">{character.name}</h3>
              <p className="text-white/70 mb-2">{character.personality}</p>
              
              {/* Популярность */}
              <div className="flex items-center justify-center space-x-1 mb-3">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm text-white/80">{character.popularity}%</span>
              </div>
            </div>

            {/* Описание */}
            <p className="text-white/90 mb-4 text-center">{character.description}</p>

            {/* Теги */}
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {character.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/20 rounded-full text-xs text-white/90"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Кнопка чата */}
            <Link
              to={`/chat/${character.id}`}
              className="gradient-btn w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center space-x-2 hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Начать чат</span>
            </Link>
          </div>
        ))}
      </div>

      {/* Информация */}
      <div className="mt-16 text-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Как это работает?</h2>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div>
              <div className="text-3xl mb-2">1️⃣</div>
              <h3 className="font-semibold mb-2">Выберите персонажа</h3>
              <p className="text-white/80">Каждый имеет уникальную личность и характер</p>
            </div>
            <div>
              <div className="text-3xl mb-2">2️⃣</div>
              <h3 className="font-semibold mb-2">Начните общение</h3>
              <p className="text-white/80">AI запомнит ваши разговоры и предпочтения</p>
            </div>
            <div>
              <div className="text-3xl mb-2">3️⃣</div>
              <h3 className="font-semibold mb-2">Развивайте отношения</h3>
              <p className="text-white/80">Создавайте глубокие эмоциональные связи</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Characters
