import React from 'react'

export const Hero: React.FC = () => {
  return (
    <section className="mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="@container @[480px]:p-4">
          <div
            className="flex min-h-[480px] flex-col gap-8 bg-cover bg-center bg-no-repeat @[480px]:gap-12 @[480px]:rounded-xl items-start justify-end px-4 pb-10 @[480px]:px-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(17, 16, 34, 0.4) 0%, rgba(17, 16, 34, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDzmS_83rcjGaum8gb4E-N3ZW7G-M58MLNkBeHrQpZnIdiDYdq9_wTZ5358GP_sJoqRImpOimpwknBOEGt5FDPBrgKGusnOa0RJNUkkIWzD8shUqRFWfiRdn2V62u3GfH-y-iy9SD6Ta8ytsPuw8cRES1Meb6Fza0LfX-tiZgpu9YELKaDArr6ma3LbLVCHpLAkdxvZ7xG73KoUFBiWd0YwJfy5z7Tu3lWahRSaWM_MP2tLpC3gaz4i3p1QUbBro0Py5RjXzSJASQ")',
            }}
          >
            <div className="flex flex-col gap-4 text-left max-w-3xl">
              <h1 className="text-white text-4xl font-black leading-tight @[480px]:text-5xl @[480px]:font-black">
                Empowering Businesses with AI and Intelligent Automation
              </h1>
              <h2 className="text-white/90 text-sm @[480px]:text-base">
                Arcway Nexus integrates AI into your systems — transforming
                workflows, boosting efficiency, and unlocking smarter
                solutions.
              </h2>
            </div>
            <div className="flex-wrap gap-3 flex">
              <a
                href="#contact"
                className="flex items-center justify-center rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
              >
                Get Started
              </a>
              <button className="flex items-center justify-center rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-white/10 text-white font-bold hover:bg-white/20 transition-colors">
                View Our Chatbot
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

