/**
 * Data formatting utilities
 */

/**
 * Format email address (lowercase, trim)
 */
export function formatEmail(email: string): string {
  return email.toLowerCase().trim()
}

/**
 * Format name (capitalize first letter of each word)
 */
export function formatName(name: string): string {
  return name
    .trim()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

