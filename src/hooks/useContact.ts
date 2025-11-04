import { useContactViewModel } from '@/viewmodels/contact/contactViewModel'
import { ContactFormData } from '@/models/contact/types'
import { useCallback } from 'react'

/**
 * Hook to connect View components to Contact ViewModel
 */
export function useContact() {
  const store = useContactViewModel()

  // Memoized field setters
  const setFieldValue = useCallback(
    (field: keyof ContactFormData, value: string) => {
      store.setFieldValue(field, value)
    },
    [store]
  )

  const setFieldTouched = useCallback(
    (field: keyof ContactFormData, touched: boolean) => {
      store.setTouched(field, touched)
    },
    [store]
  )

  // Computed values
  const isFormValid =
    !store.errors.name && !store.errors.email && !store.errors.message

  const isFormDirty =
    store.formData.name !== '' ||
    store.formData.email !== '' ||
    store.formData.message !== ''

  return {
    // Form data
    formData: store.formData,
    // UI state
    isLoading: store.isLoading,
    isSuccess: store.isSuccess,
    error: store.error,
    // Field state
    touched: store.touched,
    errors: store.errors,
    // Actions
    setFieldValue,
    setFieldTouched,
    submitForm: store.submitForm,
    resetForm: store.resetForm,
    clearError: store.clearError,
    // Computed
    isFormValid,
    isFormDirty,
  }
}

