import { ContactFormData, ContactFormErrors } from '@/models/contact/types'

/**
 * Contact ViewModel State
 */
export interface ContactViewModelState {
  // Form data
  formData: ContactFormData
  // UI state
  isLoading: boolean
  isSuccess: boolean
  error: string | null
  // Field-level state
  touched: {
    name: boolean
    email: boolean
    message: boolean
  }
  // Validation errors
  errors: ContactFormErrors
}

/**
 * Contact ViewModel Actions
 */
export interface ContactViewModelActions {
  // Form actions
  setFieldValue: (field: keyof ContactFormData, value: string) => void
  setTouched: (field: keyof ContactFormData, value: boolean) => void
  submitForm: () => Promise<void>
  resetForm: () => void
  clearError: () => void
  // Validation
  validateForm: () => boolean
  validateField: (field: keyof ContactFormData) => string | undefined
}

/**
 * Contact ViewModel Store
 */
export type ContactViewModelStore = ContactViewModelState & ContactViewModelActions

