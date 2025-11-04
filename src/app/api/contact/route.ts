import { NextRequest, NextResponse } from 'next/server'
import { ContactService } from '@/services/supabase/contact.service'
import { z } from 'zod'

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request body
    const validationResult = contactSchema.safeParse(body)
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

    // Submit contact form
    const result = await ContactService.submitContact(validationResult.data)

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
        message: 'Contact form submitted successfully',
        data: result,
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

