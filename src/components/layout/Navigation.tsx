import React from 'react'

export const Navigation: React.FC = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <a href="/" className="flex items-center">
              <span className="text-xl font-bold text-gray-900">Arcway Nexus</span>
            </a>
          </div>
          <div className="flex space-x-8">
            <a
              href="#features"
              className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Features
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

