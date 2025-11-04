'use client'

import React, { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export const ContactSection: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm the Arcway Nexus AI assistant. How can I help you today? Feel free to ask about our services, pricing, or technology.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      // Webhook placeholder - replace with your actual webhook URL
      const WEBHOOK_URL = process.env.NEXT_PUBLIC_CHATBOT_WEBHOOK_URL || ''

      if (WEBHOOK_URL) {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: userMessage.text,
            conversation_id: 'placeholder', // Generate or track conversation ID
          }),
        })

        if (response.ok) {
          const data = await response.json()
          const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: data.response || 'Thank you for your message. We will get back to you soon!',
            sender: 'bot',
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botMessage])
        } else {
          throw new Error('Webhook request failed')
        }
      } else {
        // Fallback response when webhook is not configured
        setTimeout(() => {
          const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: 'Thank you for your message! Our team will get back to you soon. For now, this is a placeholder response. Please configure the webhook URL in your environment variables.',
            sender: 'bot',
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, botMessage])
          setIsLoading(false)
        }, 1000)
        return
      }
    } catch (error) {
      console.error('Error sending message to webhook:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again later or contact us directly.',
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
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
              Let's Build the Future Together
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
                {messages.map((message) => (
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
                    </div>
                  </div>
                ))}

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
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    className="w-full bg-[#111022] border border-white/10 rounded-full text-white px-5 py-3 pr-12 focus:ring-2 focus:ring-primary focus:border-primary transition-colors disabled:opacity-50"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex cursor-pointer items-center justify-center rounded-full h-9 w-9 bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Send message"
                  >
                    <span className="material-symbols-outlined">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

