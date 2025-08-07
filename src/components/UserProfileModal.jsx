import React, { useState, useEffect } from 'react'
import { X, User, Save } from 'lucide-react'

const UserProfileModal = ({ isOpen, onClose }) => {
  const [userName, setUserName] = useState('')
  const [userDescription, setUserDescription] = useState('')

  useEffect(() => {
    // Загружаем сохраненные данные пользователя
    const savedName = localStorage.getItem('userName') || ''
    const savedDescription = localStorage.getItem('userDescription') || ''
    setUserName(savedName)
    setUserDescription(savedDescription)
  }, [isOpen])

  const handleSave = () => {
    // Сохраняем данные пользователя
    localStorage.setItem('userName', userName)
    localStorage.setItem('userDescription', userDescription)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md w-full mx-4 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <User className="w-6 h-6 mr-2" />
            Мой профиль
          </h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Имя пользователя */}
          <div>
            <label className="block text-white font-semibold mb-2">
              Ваше имя
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Например: Саша"
              className="w-full bg-white/20 backdrop-blur-md text-white placeholder-white/50 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <p className="text-white/60 text-xs mt-1">
              Как персонажи будут к вам обращаться
            </p>
          </div>

          {/* Описание пользователя */}
          <div>
            <label className="block text-white font-semibold mb-2">
              Описание
            </label>
            <textarea
              value={userDescription}
              onChange={(e) => setUserDescription(e.target.value)}
              placeholder="Например: Голубые глаза, рост 190, вес 59, студент, люблю спорт..."
              className="w-full bg-white/20 backdrop-blur-md text-white placeholder-white/50 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows="4"
            />
            <p className="text-white/60 text-xs mt-1">
              Опишите себя, чтобы персонажи лучше вас понимали
            </p>
          </div>

          {/* Информация */}
          <div className="bg-white/5 rounded-lg p-4">
            <h4 className="text-white font-semibold mb-2">Как это работает?</h4>
            <ul className="text-white/80 text-sm space-y-1">
              <li>• Персонажи будут использовать ваше имя в разговоре</li>
              <li>• Описание поможет им лучше понимать вас</li>
              <li>• Все данные сохраняются только локально</li>
              <li>• Вы можете изменить информацию в любое время</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => {
              setUserName('')
              setUserDescription('')
              localStorage.removeItem('userName')
              localStorage.removeItem('userDescription')
            }}
            className="px-4 py-2 text-white/70 hover:text-white transition-colors"
          >
            Очистить
          </button>
          <button
            onClick={handleSave}
            className="gradient-btn px-6 py-2 rounded-lg text-white font-semibold hover:scale-105 transition-transform flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Сохранить</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default UserProfileModal
