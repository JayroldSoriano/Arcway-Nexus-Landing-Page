import { supabase } from '@/services/supabase/client'
import { Contact, ContactSubmission } from '@/models/contact/types'
import { ContactError } from '@/models/contact/types'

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
}

