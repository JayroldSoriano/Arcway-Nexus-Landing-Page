import { createClient } from '@supabase/supabase-js'

// Use service role key for server-side operations (more secure)
// Fallback to anon key if service role is not available
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables')
}

// Create a server-side Supabase client
const supabase = createClient(supabaseUrl, supabaseKey)

export interface ChatMessage {
  id: string
  conversation_id: string
  text: string
  role: 'user' | 'bot' // 'user' = visitor, 'bot' = chatbot
  created_at: string
}

export interface ChatMessageInsert {
  conversation_id: string
  text: string
  role: 'user' | 'bot' // 'user' = visitor, 'bot' = chatbot
}

export interface ChatError {
  error: true
  message: string
  code: string
}

export class ChatService {
  /**
   * Get all messages for a conversation
   */
  static async getMessages(conversationId: string): Promise<ChatMessage[] | ChatError> {
    try {
      const { data, error } = await supabase
        .from('landing_page_chat')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true })

      if (error) {
        return {
          error: true,
          message: error.message || 'Failed to fetch messages',
          code: error.code || 'UNKNOWN_ERROR',
        }
      }

      return (data || []).map((msg) => ({
        id: msg.id,
        conversation_id: msg.conversation_id,
        text: msg.text,
        role: msg.role as 'user' | 'bot',
        created_at: msg.created_at,
      }))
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
   * Save a message to the database
   */
  static async saveMessage(
    message: ChatMessageInsert
  ): Promise<ChatMessage | ChatError> {
    try {
      const { data, error } = await supabase
        .from('landing_page_chat')
        .insert([
          {
            conversation_id: message.conversation_id,
            text: message.text,
            role: message.role,
          },
        ])
        .select()
        .single()

      if (error) {
        return {
          error: true,
          message: error.message || 'Failed to save message',
          code: error.code || 'UNKNOWN_ERROR',
        }
      }

      if (!data) {
        return {
          error: true,
          message: 'No data returned from server',
          code: 'NO_DATA',
        }
      }

      return {
        id: data.id,
        conversation_id: data.conversation_id,
        text: data.text,
        role: data.role as 'user' | 'bot',
        created_at: data.created_at,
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
   * Save multiple messages at once
   */
  static async saveMessages(
    messages: ChatMessageInsert[]
  ): Promise<ChatMessage[] | ChatError> {
    try {
      const { data, error } = await supabase
        .from('landing_page_chat')
        .insert(messages)
        .select()

      if (error) {
        return {
          error: true,
          message: error.message || 'Failed to save messages',
          code: error.code || 'UNKNOWN_ERROR',
        }
      }

      if (!data || data.length === 0) {
        return {
          error: true,
          message: 'No data returned from server',
          code: 'NO_DATA',
        }
      }

      return data.map((msg) => ({
        id: msg.id,
        conversation_id: msg.conversation_id,
        text: msg.text,
        role: msg.role as 'user' | 'bot',
        created_at: msg.created_at,
      }))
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

