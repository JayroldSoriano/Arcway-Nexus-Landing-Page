/**
 * Validation utilities for form fields
 */

const MIN_NAME_LENGTH = 2
const MAX_NAME_LENGTH = 100
const MAX_MESSAGE_LENGTH = 1000
const MIN_MESSAGE_LENGTH = 10

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validate name field
 */
export function validateName(name: string): string | undefined {
  if (!name || name.trim().length === 0) {
    return 'Name is required'
  }

  if (name.trim().length < MIN_NAME_LENGTH) {
    return `Name must be at least ${MIN_NAME_LENGTH} characters`
  }

  if (name.length > MAX_NAME_LENGTH) {
    return `Name must be less than ${MAX_NAME_LENGTH} characters`
  }

  return undefined
}

/**
 * Validate email field
 */
export function validateEmail(email: string): string | undefined {
  if (!email || email.trim().length === 0) {
    return 'Email is required'
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address'
  }

  return undefined
}

/**
 * Validate message field
 */
export function validateMessage(message: string): string | undefined {
  if (!message || message.trim().length === 0) {
    return 'Message is required'
  }

  if (message.trim().length < MIN_MESSAGE_LENGTH) {
    return `Message must be at least ${MIN_MESSAGE_LENGTH} characters`
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return `Message must be less than ${MAX_MESSAGE_LENGTH} characters`
  }

  return undefined
}

