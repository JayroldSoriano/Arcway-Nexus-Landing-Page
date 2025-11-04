import React from 'react'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { ContactFormData } from '@/models/contact/types'

export interface FormFieldProps {
  field: keyof ContactFormData
  label: string
  type?: 'text' | 'email' | 'textarea'
  placeholder?: string
  value: string
  error?: string
  touched: boolean
  onChange: (value: string) => void
  onBlur: () => void
  required?: boolean
}

export const FormField: React.FC<FormFieldProps> = ({
  field,
  label,
  type = 'text',
  placeholder,
  value,
  error,
  touched,
  onChange,
  onBlur,
  required = true,
}) => {
  const showError = touched && error

  if (type === 'textarea') {
    return (
      <Textarea
        label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        error={showError ? error : undefined}
        rows={5}
        required={required}
      />
    )
  }

  return (
    <Input
      type={type}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      placeholder={placeholder}
      error={showError ? error : undefined}
      required={required}
    />
  )
}

