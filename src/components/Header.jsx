import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, Users, Home, Sparkles, Settings, User } from 'lucide-react'
import SettingsModal from './SettingsModal'
import UserProfileModal from './UserProfileModal'

const Header = () => {
  const location = useLocation()
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const navItems = [
    { path: '/', label: 'Главная', icon: Home },
    { path: '/characters', label: 'Персонажи', icon: Users },
    { path: '/chat/default', label: 'Чат', icon: MessageCircle },
  ]

  return (
    <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Логотип */}
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-purple-200 transition-colors">
            <Sparkles className="w-8 h-8" />
            <span className="text-xl font-bold">Local AI Chat</span>
          </Link>

          {/* Навигация */}
          <nav className="flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden md:block">{item.label}</span>
                </Link>
              )
            })}
          </nav>

                         {/* Дополнительные кнопки */}
               <div className="flex items-center space-x-4">
                 {/* Настройки */}
                 <button
                   onClick={() => setShowSettings(true)}
                   className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
                 >
                   <Settings className="w-5 h-5" />
                   <span className="hidden md:block">Настройки</span>
                 </button>

                 {/* Профиль пользователя */}
                 <button
                   onClick={() => setShowProfile(true)}
                   className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
                 >
                   <User className="w-5 h-5" />
                   <span className="hidden md:block">Профиль</span>
                 </button>

                 {/* Индикатор статуса */}
                 <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                   <span className="text-white/80 text-sm hidden md:block">Локальный режим</span>
                 </div>
               </div>
        </div>
      </div>
      {/* Модальные окна */}
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
      
      <UserProfileModal 
        isOpen={showProfile} 
        onClose={() => setShowProfile(false)} 
      />
    </header>
  )
}

export default Header
