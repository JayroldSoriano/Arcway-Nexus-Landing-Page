/**
 * Contact form submission data (what user submits)
 */
export interface ContactSubmission {
  name: string
  email: string
  message: string
}

/**
 * Contact entity (what's stored in database)
 */
export interface Contact {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
  updatedAt: string
}

/**
 * Contact form data (for ViewModel state)
 */
export interface ContactFormData {
  name: string
  email: string
  message: string
}

/**
 * Contact form field errors
 */
export interface ContactFormErrors {
  name?: string
  email?: string
  message?: string
}

/**
 * Contact service error
 */
export interface ContactError {
  error: true
  message: string
  code: string
}

