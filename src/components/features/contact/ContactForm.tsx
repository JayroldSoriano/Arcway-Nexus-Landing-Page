'use client'

import React from 'react'
import { useContact } from '@/hooks/useContact'
import { FormField } from './FormField'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const ContactForm: React.FC = () => {
  const {
    formData,
    isLoading,
    isSuccess,
    error,
    touched,
    errors,
    setFieldValue,
    setFieldTouched,
    submitForm,
    clearError,
  } = useContact()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await submitForm()
  }

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    setFieldValue(field, value)
    // Clear general error when user starts typing
    if (error) {
      clearError()
    }
  }

  const handleFieldBlur = (field: keyof typeof formData) => {
    setFieldTouched(field, true)
  }

  return (
    <Card title="Get in Touch" className="max-w-2xl mx-auto">
      {isSuccess && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-green-800">
            Thank you for your message! We&apos;ll get back to you soon.
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <FormField
          field="name"
          label="Name"
          type="text"
          placeholder="Your full name"
          value={formData.name}
          error={errors.name}
          touched={touched.name}
          onChange={(value) => handleFieldChange('name', value)}
          onBlur={() => handleFieldBlur('name')}
        />

        <FormField
          field="email"
          label="Email"
          type="email"
          placeholder="your.email@example.com"
          value={formData.email}
          error={errors.email}
          touched={touched.email}
          onChange={(value) => handleFieldChange('email', value)}
          onBlur={() => handleFieldBlur('email')}
        />

        <FormField
          field="message"
          label="Message"
          type="textarea"
          placeholder="Tell us about your project..."
          value={formData.message}
          error={errors.message}
          touched={touched.message}
          onChange={(value) => handleFieldChange('message', value)}
          onBlur={() => handleFieldBlur('message')}
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            disabled={isLoading || isSuccess}
          >
            {isSuccess ? 'Message Sent!' : 'Send Message'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

