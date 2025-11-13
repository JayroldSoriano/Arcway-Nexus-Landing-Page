import React from 'react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="flex flex-1 justify-center px-4 sm:px-8 md:px-20 lg:px-40 py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <main className="flex flex-col gap-16 md:gap-24">
          <section className="my-10 @container">
            <div className="@[480px]:p-4">
              <div
                className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center text-center px-4 py-10 @[480px]:px-10"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(17, 16, 34, 0.4) 0%, rgba(17, 16, 34, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDzmS_83rcjGaum8gb4E-N3ZW7G-M58MLNkBeHrQpZnIdiDYdq9_wTZ5358GP_sJoqRImpOimpwknBOEGt5FDPBrgKGusnOa0RJNUkkIWzD8shUqRFWfiRdn2V62u3GfH-y-iy9SD6Ta8ytsPuw8cRES1Meb6Fza0LfX-tiZgpu9YELKaDArr6ma3LbLVCHpLAkdxvZ7xG73KoUFBiWd0YwJfy5z7Tu3lWahRSaWM_MP2tLpC3gaz4i3p1QUbBro0Py5RjXzSJASQ")',
                }}
                aria-label="Abstract visualization of a neural network with glowing blue and purple lines on a dark background"
              >
                <div className="flex flex-col gap-4 max-w-3xl">
                  <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                    About Arcway Nexus
                  </h1>
                  <p className="text-white/90 text-base font-normal leading-normal max-w-2xl mx-auto sm:text-lg @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">
                    Forging the future of business intelligence through innovative AI integration and
                    transformative automation.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center px-4">
            <div className="flex flex-col gap-4">
              <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em]">
                Our Story
              </h2>
              <p className="text-white/80 text-base font-normal leading-normal">
                Founded by a team of AI pioneers and software engineers, Arcway Nexus was born from
                a shared vision: to make intelligent automation accessible and transformative for
                businesses of all sizes. We saw the potential of AI not just as a tool, but as a
                core driver of innovation and efficiency. Our journey began with a commitment to
                demystify complex technologies and build solutions that deliver tangible results,
                empowering our clients to navigate the future with confidence.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em]">
                Our Mission
              </h2>
              <p className="text-white/80 text-base font-normal leading-normal">
                Our mission is to empower businesses by seamlessly integrating artificial
                intelligence and automation into their operations. We strive to transform complex
                challenges into smart, efficient solutions that unlock growth, enhance productivity,
                and create a sustainable competitive advantage. We are dedicated to building the
                intelligent systems that will define the next generation of industry.
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-10 px-4 py-16 md:py-24">
            <div className="text-center">
              <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em] max-w-xl mx-auto">
                The Core Principles That Drive Us
              </h2>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 p-0">
              <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1c1b27] p-6 flex-col text-center items-center">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-4xl">lightbulb</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold leading-tight">Innovation</h3>
                  <p className="text-[#9e9cba] text-sm font-normal leading-normal">
                    We constantly explore the frontiers of AI to deliver creative, forward-thinking
                    solutions that redefine what&apos;s possible.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1c1b27] p-6 flex-col text-center items-center">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-4xl">groups</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold leading-tight">Partnership</h3>
                  <p className="text-[#9e9cba] text-sm font-normal leading-normal">
                    Your success is our success. We work collaboratively with our clients to
                    understand their unique needs and build lasting relationships.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1c1b27] p-6 flex-col text-center items-center">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-4xl">verified_user</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold leading-tight">Integrity</h3>
                  <p className="text-[#9e9cba] text-sm font-normal leading-normal">
                    We are committed to the highest standards of ethics and transparency in
                    everything we do, ensuring trust and reliability.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1c1b27] p-6 flex-col text-center items-center">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-lg font-bold leading-tight">Excellence</h3>
                  <p className="text-[#9e9cba] text-sm font-normal leading-normal">
                    We pursue excellence relentlessly, from the code we write to the support we
                    provide, delivering superior quality and performance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col items-center gap-8 px-4 py-16 text-center mt-12 md:mt-24">
            <div className="flex flex-col gap-3">
              <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.033em]">
                Let&apos;s Build the Future Together
              </h2>
              <p className="text-white/80 text-base font-normal leading-normal max-w-xl mx-auto">
                Ready to transform your business with AI? Reach out and our team will be in touch
                to discuss your vision.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
            >
              <span className="truncate">Contact Us</span>
            </Link>
          </section>
        </main>
      </div>
    </div>
  )
}

