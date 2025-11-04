import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-solid border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <p className="text-white/50 text-sm">
            © 2024 Arcway Nexus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

