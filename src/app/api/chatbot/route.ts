import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route to proxy chatbot webhook requests
 * This bypasses CORS issues by making server-to-server requests
 */
export async function POST(request: NextRequest) {
  const webhookLogger = {
    info: (message: string, data?: Record<string, unknown>) => {
      console.log(`[API/Chatbot] [INFO] ${message}`, data ? { ...data } : '')
    },
    warn: (message: string, data?: Record<string, unknown>) => {
      console.warn(`[API/Chatbot] [WARN] ${message}`, data ? { ...data } : '')
    },
    error: (message: string, error?: unknown, data?: Record<string, unknown>) => {
      console.error(`[API/Chatbot] [ERROR] ${message}`, {
        error: error instanceof Error ? {
          message: error.message,
          stack: error.stack,
          name: error.name,
        } : error,
        ...data,
      })
    },
    success: (message: string, data?: Record<string, unknown>) => {
      console.log(`[API/Chatbot] [SUCCESS] ${message}`, data ? { ...data } : '')
    },
  }

  const requestStartTime = Date.now()

  try {
    // Get the webhook URL from environment variables
    const WEBHOOK_URL = process.env.NEXT_PUBLIC_CHATBOT_WEBHOOK_URL || process.env.CHATBOT_WEBHOOK_URL || ''

    if (!WEBHOOK_URL) {
      webhookLogger.error('Webhook URL not configured', undefined, {
        endpoint: '/api/chatbot',
        timestamp: new Date().toISOString(),
      })

      return NextResponse.json(
        {
          error: true,
          message: 'Webhook URL not configured',
        },
        {
          status: 500,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        }
      )
    }

    // Parse the request body
    const body = await request.json()
    const { message, conversation_id } = body

    webhookLogger.info('Proxying webhook request', {
      endpoint: '/api/chatbot',
      messageLength: message?.length || 0,
      conversationId: conversation_id,
      webhookUrl: WEBHOOK_URL.replace(/\/[^\/]+$/, '/***'), // Mask sensitive parts
      timestamp: new Date().toISOString(),
    })

    // Forward the request to the actual webhook
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversation_id,
      }),
    })

    const duration = Date.now() - requestStartTime

    // Get response data
    let responseData: unknown
    try {
      responseData = await response.json()
      
      // Log the actual response structure for debugging
      webhookLogger.info('Webhook response data received', {
        endpoint: '/api/chatbot',
        responseType: typeof responseData,
        responseKeys: typeof responseData === 'object' && responseData !== null 
          ? Object.keys(responseData) 
          : 'N/A',
        responsePreview: JSON.stringify(responseData).substring(0, 500),
        timestamp: new Date().toISOString(),
      })
    } catch {
      // If response is not JSON, try to get text
      try {
        const textResponse = await response.text()
        responseData = textResponse
        
        webhookLogger.warn('Webhook returned non-JSON response', {
          endpoint: '/api/chatbot',
          responseType: 'text',
          responsePreview: textResponse.substring(0, 500),
          timestamp: new Date().toISOString(),
        })
      } catch {
        responseData = null
        webhookLogger.error('Failed to parse webhook response', undefined, {
          endpoint: '/api/chatbot',
          timestamp: new Date().toISOString(),
        })
      }
    }

    if (response.ok) {
      webhookLogger.success('Webhook proxy response received', {
        endpoint: '/api/chatbot',
        status: response.status,
        statusText: response.statusText,
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      })
    } else {
      webhookLogger.error('Webhook proxy returned error', undefined, {
        endpoint: '/api/chatbot',
        status: response.status,
        statusText: response.statusText,
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      })
    }

    // Return the response with proper CORS headers
    return NextResponse.json(responseData, {
      status: response.status,
      headers: {
        'Access-Control-Allow-Origin': '*', // Or specify your domain in production
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    })
  } catch (error) {
    const duration = Date.now() - requestStartTime

    webhookLogger.error(
      'Error proxying webhook request',
      error,
      {
        endpoint: '/api/chatbot',
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      }
    )

    return NextResponse.json(
      {
        error: true,
        message: error instanceof Error ? error.message : 'Failed to proxy webhook request',
      },
      {
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      }
    )
  }
}

// Handle OPTIONS request for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*', // Or specify your domain in production
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}

