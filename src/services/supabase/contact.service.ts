import { supabase } from '@/services/supabase/client'
import { Contact, ContactSubmission } from '@/models/contact/types'
import { ContactError } from '@/models/contact/types'

/**
 * Landing page form submission data
 */
export interface LandingPageFormSubmission {
  name: string
  email: string
  company?: string
  phone?: string
  message: string
}

/**
 * Landing page form entity
 */
export interface LandingPageForm {
  id: string
  name: string
  email: string
  company?: string
  phone?: string
  message: string
  createdAt: string
  updatedAt: string
}

export class ContactService {
  /**
   * Submit a contact form to Supabase
   */
  static async submitContact(
    data: ContactSubmission
  ): Promise<Contact | ContactError> {
    try {
      const { data: contact, error } = await supabase
        .from('contacts')
        .insert([
          {
            name: data.name,
            email: data.email,
            message: data.message,
          },
        ])
        .select()
        .single()

      if (error) {
        return {
          error: true,
          message: error.message || 'Failed to submit contact form',
          code: error.code || 'UNKNOWN_ERROR',
        }
      }

      if (!contact) {
        return {
          error: true,
          message: 'No data returned from server',
          code: 'NO_DATA',
        }
      }

      return {
        id: contact.id,
        name: contact.name,
        email: contact.email,
        message: contact.message,
        createdAt: contact.created_at,
        updatedAt: contact.updated_at,
      }
    } catch (err) {
      const error = err as Error
      return {
        error: true,
        message: error.message || 'An unexpected error occurred',
        code: 'UNEXPECTED_ERROR',
      }
    }
  }

  /**
   * Submit a landing page form to Supabase
   */
  static async submitLandingPageForm(
    data: LandingPageFormSubmission
  ): Promise<LandingPageForm | ContactError> {
    try {
      const { data: form, error } = await supabase
        .from('landing_page_forms')
        .insert([
          {
            name: data.name,
            email: data.email,
            company: data.company || null,
            phone: data.phone || null,
            message: data.message,
          },
        ])
        .select()
        .single()

      if (error) {
        return {
          error: true,
          message: error.message || 'Failed to submit form',
          code: error.code || 'UNKNOWN_ERROR',
        }
      }

      if (!form) {
        return {
          error: true,
          message: 'No data returned from server',
          code: 'NO_DATA',
        }
      }

      return {
        id: form.id,
        name: form.name,
        email: form.email,
        company: form.company || undefined,
        phone: form.phone || undefined,
        message: form.message,
        createdAt: form.created_at,
        updatedAt: form.updated_at,
      }
    } catch (err) {
      const error = err as Error
      return {
        error: true,
        message: error.message || 'An unexpected error occurred',
        code: 'UNEXPECTED_ERROR',
      }
    }
  }
}

