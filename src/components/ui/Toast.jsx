import { useEffect, useState } from 'react'

/**
 * Toast Component
 * 
 * Simple toast notification for user feedback
 * 
 * @param {Object} props
 * @param {boolean} props.show - Whether to show the toast
 * @param {string} props.message - Toast message
 * @param {Function} props.onClose - Callback when toast closes
 * @param {number} props.duration - Auto-close duration in ms (default 3000)
 */
function Toast({ show, message, onClose, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(show)

  useEffect(() => {
    if (show) {
      setIsVisible(true)
      // Auto-close after duration
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => onClose?.(), 300) // Wait for fade-out animation
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [show, duration, onClose])

  if (!isVisible) return null

  return (
    <div
      className={`fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded shadow-lg z-50 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}

export default Toast
