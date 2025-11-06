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
    return newId
  } catch (error) {
    console.warn('Failed to reset conversation ID in sessionStorage:', error)
    return generateConversationId()
  }
}

