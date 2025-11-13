'use client'

import React, { useState } from 'react'
import { ContactService } from '@/services/supabase/contact.service'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setIsSuccess(false)

    try {
      const result = await ContactService.submitLandingPageForm({
        name: formData.name,
        email: formData.email,
        company: formData.company || undefined,
        phone: formData.phone || undefined,
        message: formData.message,
      })

      if ('error' in result && result.error) {
        setError(result.message)
        setIsLoading(false)
        return
      }

      // Success - reset form
      setIsSuccess(true)
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        message: '',
      })
      setIsLoading(false)
    } catch (err) {
      const error = err as Error
      setError(error.message || 'An unexpected error occurred')
      setIsLoading(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (error) {
      setError(null)
    }
    // Clear success state when user starts typing
    if (isSuccess) {
      setIsSuccess(false)
    }
  }

  return (
    <div className="flex flex-1 justify-center px-4 sm:px-8 md:px-20 lg:px-40 py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <main className="flex flex-col gap-16 md:gap-24 py-16 md:py-24">
          <section className="flex flex-col items-center gap-12 px-4 text-center">
            <div className="flex flex-col gap-3">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                Let&apos;s Connect
              </h1>
              <p className="text-white/80 text-base font-normal leading-normal max-w-2xl mx-auto">
                We&apos;re here to answer your questions, discuss your projects, or explore how our AI and automation solutions can empower your business. Fill out the form below or use one of the alternative methods to get in touch.
              </p>
            </div>

            <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <form className="w-full flex flex-col gap-4 text-left" onSubmit={handleSubmit}>
                {isSuccess && (
                  <div className="mb-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-green-400 text-sm font-medium">
                      Thank you for your message! We&apos;ll get back to you soon.
                    </p>
                  </div>
                )}

                {error && (
                  <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <p className="text-red-400 text-sm font-medium">{error}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/80 text-sm font-medium" htmlFor="name">
                      Name
                    </label>
                    <input
                      className="w-full bg-[#1c1b27] border border-white/10 rounded-lg text-white px-3 py-2.5 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                      id="name"
                      name="name"
                      placeholder="Your Name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-white/80 text-sm font-medium" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="w-full bg-[#1c1b27] border border-white/10 rounded-lg text-white px-3 py-2.5 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                      id="email"
                      name="email"
                      placeholder="your.email@example.com"
                      required
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-sm font-medium" htmlFor="company">
                    Company
                  </label>
                  <input
                    className="w-full bg-[#1c1b27] border border-white/10 rounded-lg text-white px-3 py-2.5 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                    id="company"
                    name="company"
                    placeholder="Your Company Name"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-sm font-medium" htmlFor="phone">
                    Phone <span className="text-white/50">(Optional)</span>
                  </label>
                  <input
                    className="w-full bg-[#1c1b27] border border-white/10 rounded-lg text-white px-3 py-2.5 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 123-4567"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-sm font-medium" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-[#1c1b27] border border-white/10 rounded-lg text-white px-3 py-2.5 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                    id="message"
                    name="message"
                    placeholder="Describe your project or question..."
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors mt-2 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isLoading || isSuccess}
                >
                  <span className="truncate">
                    {isLoading ? 'Sending...' : isSuccess ? 'Message Sent!' : 'Send Message'}
                  </span>
                </button>
              </form>

              <div className="flex flex-col gap-8 text-left">
                <div className="flex flex-col gap-4">
                  <h3 className="text-white text-xl font-bold">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Email Address</p>
                        <a
                          className="text-white font-medium hover:text-primary transition-colors"
                          href="mailto:contact@arcwaynexus.com"
                        >
                          contact@arcwaynexus.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">call</span>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Phone Number</p>
                        <a
                          className="text-white font-medium hover:text-primary transition-colors"
                          href="tel:+1-800-555-0199"
                        >
                          +1-800-555-0199
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">location_on</span>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Our Address</p>
                        <a
                          className="text-white font-medium hover:text-primary transition-colors block"
                          href="https://maps.app.goo.gl/bffZjrGkUJTsvnTM8"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          W Fifth Building - Parking<br />
                          H23X+7HQ, Taguig, Metro Manila
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full aspect-video lg:aspect-square bg-gray-800 rounded-xl overflow-hidden border border-white/10">
                  <iframe
                    src="https://maps.google.com/maps?q=W+Fifth+Building+-+Parking,+H23X%2B7HQ,+Taguig,+Metro+Manila&hl=en&z=15&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Arcway Nexus Location - W Fifth Building - Parking, Taguig, Metro Manila"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}


