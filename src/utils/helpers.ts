/**
 * Helper utility functions
 */

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Truncate string to max length
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Generate a unique conversation ID
 * Format: conv_{timestamp}_{random}
 */
export function generateConversationId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 15)
  return `conv_${timestamp}_${random}`
}

/**
 * Get or create conversation ID from session storage
 * Conversation persists for the browser session
 */
export function getOrCreateConversationId(storageKey: string = 'chatbot_conversation_id'): string {
  if (typeof window === 'undefined') {
    // Server-side: generate a new ID
    return generateConversationId()
  }

  try {
    // Try to get existing conversation ID from session storage
    const existingId = sessionStorage.getItem(storageKey)
    if (existingId) {
      return existingId
    }

    // Generate new conversation ID
    const newId = generateConversationId()
    sessionStorage.setItem(storageKey, newId)
    return newId
  } catch (error) {
    // Fallback if sessionStorage is not available
    console.warn('Failed to access sessionStorage, using generated ID:', error)
    return generateConversationId()
  }
}

/**
 * Reset conversation ID (start a new conversation)
 */
export function resetConversationId(storageKey: string = 'chatbot_conversation_id'): string {
  if (typeof window === 'undefined') {
    return generateConversationId()
  }

  try {
    const newId = generateConversationId()
    sessionStorage.setItem(storageKey, newId)
    // Also reset message count for the new conversation
    resetMessageCount(newId)
    return newId
  } catch (error) {
    console.warn('Failed to reset conversation ID in sessionStorage:', error)
    return generateConversationId()
  }
}

/**
 * Get message count for a conversation from localStorage
 */
export function getMessageCount(conversationId: string): number {
  if (typeof window === 'undefined') {
    return 0
  }

  try {
    const storageKey = `chatbot_message_count_${conversationId}`
    const count = localStorage.getItem(storageKey)
    return count ? parseInt(count, 10) : 0
  } catch (error) {
    console.warn('Failed to get message count from localStorage:', error)
    return 0
  }
}

/**
 * Increment and save message count for a conversation
 */
export function incrementMessageCount(conversationId: string): number {
  if (typeof window === 'undefined') {
    return 0
  }

  try {
    const storageKey = `chatbot_message_count_${conversationId}`
    const currentCount = getMessageCount(conversationId)
    const newCount = currentCount + 1
    localStorage.setItem(storageKey, newCount.toString())
    return newCount
  } catch (error) {
    console.warn('Failed to save message count to localStorage:', error)
    return 0
  }
}

/**
 * Reset message count for a conversation
 */
export function resetMessageCount(conversationId: string): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const storageKey = `chatbot_message_count_${conversationId}`
    localStorage.removeItem(storageKey)
  } catch (error) {
    console.warn('Failed to reset message count in localStorage:', error)
  }
}

/**
 * Set message count for a conversation (useful for initialization)
 */
export function setMessageCount(conversationId: string, count: number): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const storageKey = `chatbot_message_count_${conversationId}`
    localStorage.setItem(storageKey, count.toString())
  } catch (error) {
    console.warn('Failed to set message count in localStorage:', error)
  }
}

