import { useState, useEffect } from 'react'

/**
 * ProductSocialProof Component
 * 
 * Displays social proof and urgency messages to encourage purchases.
 * Generates realistic, fake-but-believable data on component mount.
 * 
 * Features:
 * - Random viewer count (5-18)
 * - Random "recently ordered" message (50% chance)
 * - Random US state selection
 * - Low stock urgency messages
 * - Shows 2-3 messages max
 * - Data is generated once and persists for the session
 */
function ProductSocialProof() {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    // Generate messages once on mount (don't re-randomize)
    const generatedMessages = []

    // US States for "recently ordered" messages
    const usStates = [
      'California', 'Texas', 'Florida', 'New York', 'Pennsylvania',
      'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan',
      'New Jersey', 'Virginia', 'Washington', 'Arizona', 'Massachusetts',
      'Tennessee', 'Indiana', 'Missouri', 'Maryland', 'Wisconsin'
    ]

    // Low stock messages
    const stockMessages = [
      'Only 2 left in ready stock',
      'Only 3 pieces available',
      'Only 4 items remaining',
      'Just 2 pieces in stock',
      'Only 3 left in inventory',
      'Limited: 2 pieces available'
    ]

    // 1. Always show viewer count (5-18 viewers)
    const viewerCount = Math.floor(Math.random() * (18 - 5 + 1)) + 5
    generatedMessages.push({
      type: 'viewers',
      text: `${viewerCount} people are viewing this`,
      icon: 'eye'
    })

    // 2. Randomly show "recently ordered" (50% chance)
    if (Math.random() > 0.5) {
      const randomState = usStates[Math.floor(Math.random() * usStates.length)]
      const timeAgo = Math.floor(Math.random() * 15) + 1 // 1-15 minutes ago
      generatedMessages.push({
        type: 'recent',
        text: `Someone from ${randomState} ordered ${timeAgo} minute${timeAgo > 1 ? 's' : ''} ago`,
        icon: 'clock'
      })
    }

    // 3. Always show low stock message
    const stockMessage = stockMessages[Math.floor(Math.random() * stockMessages.length)]
    generatedMessages.push({
      type: 'stock',
      text: stockMessage,
      icon: 'fire'
    })

    // Shuffle messages for variety (but keep viewer count first)
    const shuffled = [generatedMessages[0], ...generatedMessages.slice(1).sort(() => Math.random() - 0.5)]
    
    // Limit to 2-3 messages (always show viewer count + 1-2 others)
    const finalMessages = shuffled.slice(0, Math.floor(Math.random() * 2) + 2) // 2-3 messages

    setMessages(finalMessages)
  }, []) // Empty dependency array - only run once on mount

  if (messages.length === 0) {
    return null
  }

  // Icon SVG components
  const EyeIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )

  const ClockIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )

  const FireIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  )

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'eye':
        return <EyeIcon />
      case 'clock':
        return <ClockIcon />
      case 'fire':
        return <FireIcon />
      default:
        return null
    }
  }

  return (
    <div className="mt-4 space-y-2">
      {messages.map((message, index) => (
        <div
          key={index}
          className="flex items-center gap-2 text-sm text-gray-600"
        >
          <span className="text-gray-400 flex-shrink-0">
            {getIcon(message.icon)}
          </span>
          <span className="text-gray-600">{message.text}</span>
        </div>
      ))}
    </div>
  )
}

export default ProductSocialProof
