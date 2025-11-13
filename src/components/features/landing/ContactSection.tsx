'use client'

import React, { useState, useRef, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { 
  getOrCreateConversationId, 
  resetConversationId,
  getMessageCount,
  incrementMessageCount,
  setMessageCount
} from '@/utils/helpers'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot' // 'user' = visitor, 'bot' = chatbot
  timestamp: Date
}

// Maximum number of user messages allowed (excluding initial bot greeting)
const MAX_USER_MESSAGES = 10

/**
 * Webhook Logger Utility
 * Provides structured logging for webhook operations
 */
const webhookLogger = {
  info: (message: string, data?: Record<string, unknown>) => {
    console.log(`[Webhook] [INFO] ${message}`, data ? { ...data } : '')
  },
  warn: (message: string, data?: Record<string, unknown>) => {
    console.warn(`[Webhook] [WARN] ${message}`, data ? { ...data } : '')
  },
  error: (message: string, error?: unknown, data?: Record<string, unknown>) => {
    console.error(`[Webhook] [ERROR] ${message}`, {
      error: error instanceof Error ? {
        message: error.message,
        stack: error.stack,
        name: error.name,
      } : error,
      ...data,
    })
  },
  success: (message: string, data?: Record<string, unknown>) => {
    console.log(`[Webhook] [SUCCESS] ${message}`, data ? { ...data } : '')
  },
}

export const ContactSection: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)
  const [conversationId, setConversationId] = useState<string>('')
  const [persistedMessageCount, setPersistedMessageCount] = useState<number>(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const historyLoadedRef = useRef<boolean>(false) // Track if history has been loaded

  // Load chat history from database
  // Note: Message saving is handled by n8n chatbot workflow, not from frontend
  const loadChatHistory = async (id: string) => {
    // Prevent duplicate loading
    if (historyLoadedRef.current) {
      webhookLogger.warn('Chat history already loaded, skipping duplicate load', {
        component: 'ContactSection',
        conversationId: id,
        timestamp: new Date().toISOString(),
      })
      return
    }

    setIsLoadingHistory(true)
    historyLoadedRef.current = true // Mark as loading to prevent duplicates

    try {
      const response = await fetch(`/api/chat/messages?conversation_id=${id}`)
      
      if (response.ok) {
        const data = await response.json()
        
        if (data.success && data.messages && data.messages.length > 0) {
          // Convert database messages to component Message format
          // Maps: database role field ('user'|'bot') -> component sender ('user'|'bot')
          // 'user' = visitor message, 'bot' = chatbot response
          const loadedMessages: Message[] = data.messages.map((msg: any) => ({
            id: msg.id,
            text: msg.text,
            sender: msg.role as 'user' | 'bot', // role from DB -> sender in component
            timestamp: new Date(msg.created_at),
          }))
          
          // Set messages directly (no need to clear first, we're replacing the entire array)
          setMessages(loadedMessages)
          
          // Count user messages for limit tracking
          const userCount = loadedMessages.filter(msg => msg.sender === 'user').length
          setPersistedMessageCount(userCount)
          setMessageCount(id, userCount) // Sync with localStorage
          
          webhookLogger.info('Chat history loaded', {
            component: 'ContactSection',
            conversationId: id,
            messageCount: loadedMessages.length,
            userMessageCount: userCount,
            timestamp: new Date().toISOString(),
          })
        } else {
          // No history found, add initial bot greeting
          const initialMessage: Message = {
            id: '1',
            text: "Hello! I'm the Arcway Nexus AI assistant. How can I help you today? Feel free to ask about our services, pricing, or technology.",
            sender: 'bot',
            timestamp: new Date(),
          }
          setMessages([initialMessage])
          // Note: Initial greeting saving is handled by n8n workflow
        }
      } else {
        // Error loading history, add initial greeting
        const initialMessage: Message = {
          id: '1',
          text: "Hello! I'm the Arcway Nexus AI assistant. How can I help you today? Feel free to ask about our services, pricing, or technology.",
          sender: 'bot',
          timestamp: new Date(),
        }
        setMessages([initialMessage])
        webhookLogger.warn('Failed to load chat history, using default greeting', {
          component: 'ContactSection',
          conversationId: id,
          timestamp: new Date().toISOString(),
        })
      }
    } catch (error) {
      // Error loading history, add initial greeting
      const initialMessage: Message = {
        id: '1',
        text: "Hello! I'm the Arcway Nexus AI assistant. How can I help you today? Feel free to ask about our services, pricing, or technology.",
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages([initialMessage])
      webhookLogger.error('Error loading chat history', error, {
        component: 'ContactSection',
        conversationId: id,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setIsLoadingHistory(false)
    }
  }

  // Initialize conversation ID and load chat history on component mount
  useEffect(() => {
    // Prevent duplicate initialization
    if (conversationId || historyLoadedRef.current) {
      return
    }

    const id = getOrCreateConversationId()
    setConversationId(id)
    
    // Load chat history from database
    loadChatHistory(id)
    
    webhookLogger.info('Conversation ID initialized', {
      component: 'ContactSection',
      conversationId: id,
      timestamp: new Date().toISOString(),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Empty dependency array - only run once on mount

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Use persisted message count (stored in localStorage)
  // This persists across page refreshes and is tied to the conversation ID
  const userMessageCount = persistedMessageCount

  // Check if message limit has been reached
  const isMessageLimitReached = userMessageCount >= MAX_USER_MESSAGES

  // Show limit message when limit is reached (only show once)
  useEffect(() => {
    if (isMessageLimitReached && userMessageCount === MAX_USER_MESSAGES) {
      // Add the limit message only once
      const limitMessage: Message = {
        id: `limit-${Date.now()}`,
        text: `I've reached my message limit for this conversation. To continue our discussion or ask more questions, please contact us through our contact form. Our team will be happy to assist you further!`,
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => {
        // Check if limit message already exists
        const hasLimitMessage = prev.some(msg => msg.id.startsWith('limit-'))
        if (hasLimitMessage) return prev
        return [...prev, limitMessage]
      })

      webhookLogger.info('Message limit reached', {
        component: 'ContactSection',
        userMessageCount,
        maxMessages: MAX_USER_MESSAGES,
        timestamp: new Date().toISOString(),
      })
    }
  }, [isMessageLimitReached, userMessageCount])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading || isMessageLimitReached) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Get current conversation ID
    const currentConversationId = conversationId || getOrCreateConversationId()
    if (!conversationId) {
      setConversationId(currentConversationId)
    }

    // Note: User message saving is handled by n8n workflow

    // Increment and persist message count
    if (currentConversationId) {
      const newCount = incrementMessageCount(currentConversationId)
      setPersistedMessageCount(newCount)
      
      webhookLogger.info('Message count incremented', {
        component: 'ContactSection',
        conversationId: currentConversationId,
        newCount,
        maxMessages: MAX_USER_MESSAGES,
        timestamp: new Date().toISOString(),
      })
    }

    const requestStartTime = Date.now()
    const messageId = userMessage.id

    try {
      // Use API proxy route to avoid CORS issues
      // The API route will handle forwarding to the actual webhook
      const API_URL = '/api/chatbot'
      const WEBHOOK_URL_ENABLED = process.env.NEXT_PUBLIC_CHATBOT_WEBHOOK_URL || ''

      // Log webhook configuration check
      if (!WEBHOOK_URL_ENABLED) {
        webhookLogger.warn('Webhook URL not configured', {
          component: 'ContactSection',
          messageId,
          timestamp: new Date().toISOString(),
        })
      } else {
        webhookLogger.info('Webhook proxy configured', {
          component: 'ContactSection',
          messageId,
          apiUrl: API_URL,
          timestamp: new Date().toISOString(),
        })
      }

      if (WEBHOOK_URL_ENABLED) {
        // Use the conversation ID from state, or generate a new one if not set
        const currentConversationId = conversationId || getOrCreateConversationId()
        if (!conversationId) {
          setConversationId(currentConversationId)
        }

        const requestPayload = {
          message: userMessage.text,
          conversation_id: currentConversationId,
        }

        // Log request initiation
        webhookLogger.info('Initiating webhook request via proxy', {
          component: 'ContactSection',
          messageId,
          messageLength: userMessage.text.length,
          conversationId: requestPayload.conversation_id,
          timestamp: new Date().toISOString(),
        })

        try {
          // Always use the API proxy route (no CORS issues)
          const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
            body: JSON.stringify(requestPayload),
          })

          const requestDuration = Date.now() - requestStartTime

          // Log response received
          webhookLogger.info('Webhook response received', {
            component: 'ContactSection',
            messageId,
            status: response.status,
            statusText: response.statusText,
            duration: `${requestDuration}ms`,
            timestamp: new Date().toISOString(),
        })

          if (response.ok) {
            try {
              const responseData = await response.json()
              
              // Log the actual response structure for debugging
              webhookLogger.info('Response data received from API', {
                component: 'ContactSection',
                messageId,
                responseType: typeof responseData,
                responseKeys: typeof responseData === 'object' && responseData !== null 
                  ? Object.keys(responseData) 
                  : 'N/A',
                responsePreview: JSON.stringify(responseData).substring(0, 500),
                timestamp: new Date().toISOString(),
              })
              
              // Extract response text from various possible structures
              let responseText: string | undefined
              
              if (typeof responseData === 'object' && responseData !== null) {
                // Try different possible field names
                responseText = (responseData as any).response || 
                              (responseData as any).message || 
                              (responseData as any).text ||
                              (responseData as any).content ||
                              (responseData as any).answer
                
                // If it's an array, try to get the first element
                if (!responseText && Array.isArray(responseData) && responseData.length > 0) {
                  const firstItem = responseData[0]
                  responseText = firstItem?.response || firstItem?.message || firstItem?.text
                }
              } else if (typeof responseData === 'string') {
                // If response is a plain string
                responseText = responseData
              }
              
              // Log what we extracted
              webhookLogger.info('Extracted response text', {
                component: 'ContactSection',
                messageId,
                hasResponseText: !!responseText,
                responseTextLength: responseText?.length || 0,
                timestamp: new Date().toISOString(),
              })
              
              // Log successful response
              webhookLogger.success('Webhook request successful', {
                component: 'ContactSection',
                messageId,
                status: response.status,
                hasResponse: !!responseData,
                hasResponseText: !!responseText,
                duration: `${requestDuration}ms`,
                timestamp: new Date().toISOString(),
              })

              const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: responseText || 'Thank you for your message. We will get back to you soon!',
                sender: 'bot',
                timestamp: new Date(),
              }
              setMessages((prev) => [...prev, botMessage])

              // Note: Bot message saving is handled by n8n workflow

              // Log message added to chat
              webhookLogger.info('Bot response message added to chat', {
                component: 'ContactSection',
                messageId,
                botMessageId: botMessage.id,
                responseLength: botMessage.text.length,
                timestamp: new Date().toISOString(),
              })
            } catch (parseError) {
              const parseDuration = Date.now() - requestStartTime
              webhookLogger.error(
                'Failed to parse webhook response as JSON',
                parseError,
                {
                  component: 'ContactSection',
                  messageId,
                  status: response.status,
                  statusText: response.statusText,
                  duration: `${parseDuration}ms`,
                  timestamp: new Date().toISOString(),
                }
              )
              throw new Error('Invalid JSON response from webhook')
            }
          } else {
            // Try to get error response body
            let errorBody: string | undefined
            try {
              errorBody = await response.text()
            } catch {
              // Ignore errors reading error body
            }

            const errorDuration = Date.now() - requestStartTime
            const error = new Error(
              `Webhook request failed with status ${response.status}: ${response.statusText}`
            )

            webhookLogger.error(
              'Webhook request failed with non-OK status',
              error,
              {
                component: 'ContactSection',
                messageId,
                status: response.status,
                statusText: response.statusText,
                errorBody: errorBody?.substring(0, 500),
                duration: `${errorDuration}ms`,
                timestamp: new Date().toISOString(),
              }
            )

            throw error
          }
        } catch (fetchError) {
          const fetchDuration = Date.now() - requestStartTime
          
          webhookLogger.error(
            'Network error during webhook request',
            fetchError,
            {
              component: 'ContactSection',
              messageId,
              duration: `${fetchDuration}ms`,
              timestamp: new Date().toISOString(),
            }
          )
          
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: 'Sorry, I encountered an error. Please try again later or contact us directly.',
            sender: 'bot',
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, errorMessage])
          
          // Note: Error message saving is handled by n8n workflow
        }
      } else {
        // Fallback response when webhook is not configured
        webhookLogger.info('Using fallback response (webhook not configured)', {
          component: 'ContactSection',
          messageId,
          timestamp: new Date().toISOString(),
        })

        setTimeout(async () => {
          const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: 'Thank you for your message! Our team will get back to you soon. For now, this is a placeholder response. Please configure the webhook URL in your environment variables.',
            sender: 'bot',
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botMessage])
          setIsLoading(false)

          // Note: Fallback message saving is handled by n8n workflow

          webhookLogger.info('Fallback response message added to chat', {
            component: 'ContactSection',
            messageId,
            botMessageId: botMessage.id,
            timestamp: new Date().toISOString(),
          })
        }, 1000)
        return
      }
    } catch (error) {
      const totalDuration = Date.now() - requestStartTime
      
      webhookLogger.error(
        'Error in webhook message handling',
        error,
        {
          component: 'ContactSection',
          messageId,
          userMessage: userMessage.text.substring(0, 100),
          duration: `${totalDuration}ms`,
          timestamp: new Date().toISOString(),
        }
      )

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again later or contact us directly.',
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])

      // Note: Error message saving is handled by n8n workflow

      webhookLogger.info('Error message added to chat', {
        component: 'ContactSection',
        messageId,
        errorMessageId: errorMessage.id,
        timestamp: new Date().toISOString(),
      })
    } finally {
      setIsLoading(false)
      const totalDuration = Date.now() - requestStartTime
      webhookLogger.info('Message handling completed', {
        component: 'ContactSection',
        messageId,
        totalDuration: `${totalDuration}ms`,
        timestamp: new Date().toISOString(),
      })
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <section id="contact" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="@container flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col gap-3">
            <h2 className="text-white text-3xl font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
              Let&apos;s Build the Future Together
            </h2>
            <p className="text-white/80 text-base font-normal leading-normal max-w-xl mx-auto">
              Have a project in mind or want to learn more about our services?
              Start a conversation with our AI assistant below.
            </p>
          </div>

          {/* Chatbot Container */}
          <div className="w-full max-w-2xl mx-auto bg-[#1c1b27] rounded-xl border border-white/10 shadow-2xl shadow-primary/10 overflow-hidden">
            <div className="p-4 sm:p-6 flex flex-col h-[480px]">
              {/* Chat Messages */}
              <div className="flex-grow space-y-4 overflow-y-auto pr-2 text-left">
                {isLoadingHistory && (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-white/60 text-sm">Loading chat history...</div>
                  </div>
                )}
                {!isLoadingHistory && messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                      message.sender === 'user' ? 'justify-end' : ''
                    }`}
                  >
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-lg">
                          smart_toy
                        </span>
                      </div>
                    )}
                    <div
                      className={`rounded-lg p-3 max-w-[80%] ${
                        message.sender === 'user'
                          ? 'bg-primary'
                          : 'bg-gray-700/50'
                      }`}
                    >
                      <p className="text-sm text-white">{message.text}</p>
                      {message.id.startsWith('limit-') && (
                        <div className="mt-3 pt-3 border-t border-white/10">
                          <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                          >
                            Contact Us
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {!isLoadingHistory && messages.length === 0 && (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-white/60 text-sm">No messages yet. Start a conversation!</div>
                  </div>
                )}

                {/* Bot Typing Indicator */}
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-lg">
                        smart_toy
                      </span>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-3 max-w-[80%] flex items-center space-x-1.5">
                      <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse [animation-delay:0s]"></span>
                      <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                      <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="mt-6 flex-shrink-0">
                <div className="relative">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder={
                      isMessageLimitReached
                        ? "Message limit reached. Please use the contact form."
                        : `Type your message... (${MAX_USER_MESSAGES - userMessageCount} remaining)`
                    }
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading || isMessageLimitReached || isLoadingHistory}
                    className="w-full bg-[#111022] border border-white/10 rounded-full text-white px-5 py-3 pr-12 focus:ring-2 focus:ring-primary focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading || isMessageLimitReached || isLoadingHistory}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex cursor-pointer items-center justify-center rounded-full h-9 w-9 bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Send message"
                  >
                    <span className="material-symbols-outlined">send</span>
                  </button>
                </div>
                {isMessageLimitReached && (
                  <div className="mt-3 text-center">
                    <p className="text-white/60 text-sm mb-2">
                      You&apos;ve reached the message limit. Please use our contact form for more assistance.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center px-6 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Go to Contact Form
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

