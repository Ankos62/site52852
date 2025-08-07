import React, { useState, useEffect } from 'react'
import { X, Shield, AlertTriangle } from 'lucide-react'

const SettingsModal = ({ isOpen, onClose, characterId = null }) => {
  const [isAdult, setIsAdult] = useState(false)
  const [showAgeVerification, setShowAgeVerification] = useState(false)
  const [playfulMode, setPlayfulMode] = useState(false)

  useEffect(() => {
    // Проверяем сохраненную настройку возраста
    const savedAdultStatus = localStorage.getItem('isAdult')
    if (savedAdultStatus === 'true') {
      setIsAdult(true)
    }

    // Проверяем настройку игривого режима для персонажа
    if (characterId) {
      const savedPlayfulMode = localStorage.getItem(`playfulMode_${characterId}`)
      setPlayfulMode(savedPlayfulMode === 'true')
    }
  }, [characterId])

  const handleAdultModeToggle = () => {
    if (!isAdult) {
      setShowAgeVerification(true)
    } else {
      setIsAdult(false)
      localStorage.setItem('isAdult', 'false')
    }
  }

  const handleAgeConfirm = () => {
    setIsAdult(true)
    localStorage.setItem('isAdult', 'true')
    setShowAgeVerification(false)
  }

  const handleAgeReject = () => {
    setShowAgeVerification(false)
    // Перенаправляем на Google
    window.location.href = 'https://www.google.com'
  }

  const handlePlayfulModeToggle = () => {
    const newPlayfulMode = !playfulMode
    setPlayfulMode(newPlayfulMode)
    if (characterId) {
      localStorage.setItem(`playfulMode_${characterId}`, newPlayfulMode.toString())
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md w-full mx-4 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            Настройки
          </h2>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Режим 18+ - только в главных настройках */}
          {!characterId && (
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold mb-1">Режим 18+</h3>
                <p className="text-white/70 text-sm">
                  Доступ к контенту для взрослых
                </p>
              </div>
              <button
                onClick={handleAdultModeToggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAdult ? 'bg-purple-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAdult ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          )}

          {/* Игривый режим - только для персонажей */}
          {characterId && (
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold mb-1">Игривый ИИ</h3>
                <p className="text-white/70 text-sm">
                  Более раскрепощенное и эмоциональное общение
                </p>
              </div>
              <button
                onClick={handlePlayfulModeToggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  playfulMode ? 'bg-purple-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    playfulMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          )}

          {/* Информация */}
          <div className="bg-white/5 rounded-lg p-4">
            <h4 className="text-white font-semibold mb-2 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
              Информация
            </h4>
            <ul className="text-white/80 text-sm space-y-1">
              <li>• Все данные хранятся локально</li>
              <li>• Никакая информация не передается в интернет</li>
              <li>• Режим 18+ открывает дополнительных персонажей</li>
              <li>• Вы можете изменить настройки в любое время</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="gradient-btn px-6 py-2 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
          >
            Сохранить
          </button>
        </div>
      </div>

      {/* Модальное окно верификации возраста */}
      {showAgeVerification && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-60">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-sm w-full mx-4 border border-white/20">
            <div className="text-center">
              <AlertTriangle className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4">
                Подтверждение возраста
              </h3>
              <p className="text-white/80 mb-6">
                Для доступа к контенту 18+ необходимо подтвердить, что вам исполнилось 18 лет.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={handleAgeConfirm}
                  className="w-full gradient-btn py-3 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
                >
                  Подтверждаю, мне есть 18 лет
                </button>
                <button
                  onClick={handleAgeReject}
                  className="w-full bg-gray-600 hover:bg-gray-700 py-3 rounded-lg text-white font-semibold transition-colors"
                >
                  Выйти
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SettingsModal
