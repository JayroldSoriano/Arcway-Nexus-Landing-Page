import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-solid border-white/10 px-10 py-6 mt-16">
      <p className="text-white/50 text-sm">© 2024 Arcway Nexus. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <a
          className="text-white/50 hover:text-white transition-colors"
          data-alt="LinkedIn social media icon"
          href="#"
          aria-label="LinkedIn"
        >
          <svg
            aria-hidden="true"
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              clipRule="evenodd"
              d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
              fillRule="evenodd"
            ></path>
          </svg>
        </a>
        <a
          className="text-white/50 hover:text-white transition-colors"
          data-alt="Twitter social media icon"
          href="#"
          aria-label="Twitter"
        >
          <svg
            aria-hidden="true"
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.177-1.354.23-2.067.087.625 1.902 2.445 3.284 4.6 3.321-1.685 1.318-3.812 2.1-6.117 2.1-.398 0-.79-.023-1.175-.068 2.179 1.397 4.768 2.212 7.548 2.212 9.058 0 14.01-7.502 14.01-14.01 0-.213-.005-.426-.015-.637.961-.695 1.797-1.562 2.457-2.549z"></path>
          </svg>
        </a>
      </div>
    </footer>
  )
}

