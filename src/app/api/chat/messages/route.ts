import { NextRequest, NextResponse } from 'next/server'
import { ChatService } from '@/services/supabase/chat.service'
import { z } from 'zod'

// Validation schema for saving a message
const saveMessageSchema = z.object({
  conversation_id: z.string().min(1, 'Conversation ID is required'),
  text: z.string().min(1, 'Message text is required'),
  role: z.enum(['user', 'bot'], {
    errorMap: () => ({ message: 'Role must be either "user" or "bot"' }),
  }),
})

/**
 * GET /api/chat/messages?conversation_id=xxx
 * Fetch all messages for a conversation
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const conversationId = searchParams.get('conversation_id')

    if (!conversationId) {
      return NextResponse.json(
        {
          error: true,
          message: 'conversation_id query parameter is required',
        },
        { status: 400 }
      )
    }

    const result = await ChatService.getMessages(conversationId)

    // Check if result is an error
    if ('error' in result && result.error) {
      return NextResponse.json(
        {
          error: true,
          message: result.message,
        },
        { status: 500 }
      )
    }

    // Success
    return NextResponse.json(
      {
        success: true,
        messages: result,
      },
      { status: 200 }
    )
  } catch (error) {
    const err = error as Error
    return NextResponse.json(
      {
        error: true,
        message: err.message || 'An unexpected error occurred',
      },
      { status: 500 }
    )
  }
}

/**
 * POST /api/chat/messages
 * Save a new message
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request body
    const validationResult = saveMessageSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: true,
          message: 'Validation failed',
          errors: validationResult.error.errors,
        },
        { status: 400 }
      )
    }

    // Save message
    const result = await ChatService.saveMessage(validationResult.data)

    // Check if result is an error
    if ('error' in result && result.error) {
      return NextResponse.json(
        {
          error: true,
          message: result.message,
        },
        { status: 500 }
      )
    }

    // Success
    return NextResponse.json(
      {
        success: true,
        message: result,
      },
      { status: 201 }
    )
  } catch (error) {
    const err = error as Error
    return NextResponse.json(
      {
        error: true,
        message: err.message || 'An unexpected error occurred',
      },
      { status: 500 }
    )
  }
}

