import React from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Heart, Sparkles, Users } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: MessageCircle,
      title: 'Умный чат',
      description: 'Общайтесь с AI персонажами, которые помнят ваши разговоры'
    },
    {
      icon: Heart,
      title: 'Эмоциональная связь',
      description: 'Создавайте глубокие отношения с персонажами'
    },
    {
      icon: Sparkles,
      title: '100% бесплатно',
      description: 'Никаких донатов и скрытых платежей'
    },
    {
      icon: Users,
      title: 'Множество персонажей',
      description: 'Выбирайте из различных личностей и характеров'
    }
  ]

  return (
    <div className="text-center text-white">
      {/* Герой секция */}
      <div className="mb-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
          Local AI Chat
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
          Ваш персональный AI компаньон. Общайтесь, флиртуйте, делитесь секретами - 
          всё это бесплатно и локально на вашем устройстве.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/characters"
            className="gradient-btn px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center justify-center space-x-2 hover:scale-105 transition-transform"
          >
            <Users className="w-6 h-6" />
            <span>Выбрать персонажа</span>
          </Link>
          
          <Link
            to="/chat/default"
            className="bg-white/20 backdrop-blur-md px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center justify-center space-x-2 hover:bg-white/30 transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Начать чат</span>
          </Link>
        </div>
      </div>

      {/* Особенности */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/80">{feature.description}</p>
            </div>
          )
        })}
      </div>

      {/* Статистика */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Почему Local AI Chat?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-300 mb-2">∞</div>
            <div className="text-lg font-semibold mb-1">Бесплатные сообщения</div>
            <div className="text-white/70">Никаких лимитов</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-300 mb-2">🔒</div>
            <div className="text-lg font-semibold mb-1">Приватность</div>
            <div className="text-white/70">Всё локально на вашем устройстве</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-300 mb-2">⚡</div>
            <div className="text-lg font-semibold mb-1">Быстро</div>
            <div className="text-white/70">Мгновенные ответы</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
