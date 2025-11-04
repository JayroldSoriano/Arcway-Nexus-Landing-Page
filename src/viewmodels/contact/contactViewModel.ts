import { create } from 'zustand'
import { ContactViewModelStore, ContactViewModelState } from './types'
import { ContactFormData, ContactFormErrors } from '@/models/contact/types'
import { ContactService } from '@/services/supabase/contact.service'
import { validateEmail, validateName, validateMessage } from '@/utils/validators'

const initialState: ContactViewModelState = {
  formData: {
    name: '',
    email: '',
    message: '',
  },
  isLoading: false,
  isSuccess: false,
  error: null,
  touched: {
    name: false,
    email: false,
    message: false,
  },
  errors: {},
}

export const useContactViewModel = create<ContactViewModelStore>((set, get) => ({
  ...initialState,

  /**
   * Set field value
   */
  setFieldValue: (field: keyof ContactFormData, value: string) => {
    set((state) => ({
      formData: {
        ...state.formData,
        [field]: value,
      },
      // Clear error when user starts typing
      error: null,
      isSuccess: false,
      // Validate field if it's been touched
      errors: {
        ...state.errors,
        [field]: state.touched[field] ? get().validateField(field) : undefined,
      },
    }))
  },

  /**
   * Set touched state for a field
   */
  setTouched: (field: keyof ContactFormData, value: boolean) => {
    set((state) => ({
      touched: {
        ...state.touched,
        [field]: value,
      },
      // Validate field when touched
      errors: {
        ...state.errors,
        [field]: value ? get().validateField(field) : undefined,
      },
    }))
  },

  /**
   * Validate a single field
   */
  validateField: (field: keyof ContactFormData): string | undefined => {
    const { formData } = get()
    const value = formData[field]

    switch (field) {
      case 'name':
        return validateName(value)
      case 'email':
        return validateEmail(value)
      case 'message':
        return validateMessage(value)
      default:
        return undefined
    }
  },

  /**
   * Validate entire form
   */
  validateForm: (): boolean => {
    const { formData } = get()
    const errors: ContactFormErrors = {}

    // Validate all fields
    errors.name = validateName(formData.name)
    errors.email = validateEmail(formData.email)
    errors.message = validateMessage(formData.message)

    // Update errors in state
    set({ errors })

    // Mark all fields as touched
    set({
      touched: {
        name: true,
        email: true,
        message: true,
      },
    })

    // Return true if no errors
    return !errors.name && !errors.email && !errors.message
  },

  /**
   * Submit contact form
   */
  submitForm: async () => {
    const { formData, validateForm } = get()

    // Validate form before submission
    if (!validateForm()) {
      return
    }

    // Set loading state
    set({
      isLoading: true,
      error: null,
      isSuccess: false,
    })

    try {
      // Call service to submit contact
      const result = await ContactService.submitContact(formData)

      // Check if result is an error
      if ('error' in result && result.error) {
        set({
          isLoading: false,
          error: result.message,
          isSuccess: false,
        })
        return
      }

      // Success - reset form and show success state
      set({
        isLoading: false,
        isSuccess: true,
        error: null,
        formData: {
          name: '',
          email: '',
          message: '',
        },
        touched: {
          name: false,
          email: false,
          message: false,
        },
        errors: {},
      })
    } catch (err) {
      const error = err as Error
      set({
        isLoading: false,
        error: error.message || 'An unexpected error occurred',
        isSuccess: false,
      })
    }
  },

  /**
   * Reset form to initial state
   */
  resetForm: () => {
    set(initialState)
  },

  /**
   * Clear error message
   */
  clearError: () => {
    set({ error: null })
  },
}))

