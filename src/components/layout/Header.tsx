'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const Header: React.FC = () => {
  const pathname = usePathname()
  const isContactPage = pathname === '/contact'
  const isAboutPage = pathname === '/about'
  const isSolutionsPage = pathname === '/solutions'

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-4 sm:px-10 py-3 sticky top-0 bg-background-dark/80 backdrop-blur-sm z-50">
      <Link href="/" className="flex items-center gap-4 text-white">
        <div className="size-6 text-primary">
          <svg
            fill="currentColor"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_6_319)">
              <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"></path>
            </g>
            <defs>
              <clipPath id="clip0_6_319">
                <rect fill="white" height="48" width="48"></rect>
              </clipPath>
            </defs>
          </svg>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
          Arcway Nexus
        </h2>
      </Link>
      <div className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <Link
            className={`transition-colors text-sm font-medium leading-normal ${
              isAboutPage
                ? 'text-primary hover:text-primary/90'
                : 'text-white/80 hover:text-white'
            }`}
            href="/about"
          >
            About
          </Link>
          <Link
            className={`transition-colors text-sm font-medium leading-normal ${
              isSolutionsPage
                ? 'text-primary hover:text-primary/90'
                : 'text-white/80 hover:text-white'
            }`}
            href="/solutions"
          >
            Solutions
          </Link>
          <Link
            className={`transition-colors text-sm font-medium leading-normal ${
              isContactPage
                ? 'text-primary hover:text-primary/90'
                : 'text-white/80 hover:text-white'
            }`}
            href="/contact"
          >
            Contact
          </Link>
        </div>
        <Link
          href="/contact"
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
        >
          <span className="truncate">Get Started</span>
        </Link>
      </div>
    </header>
  )
}

