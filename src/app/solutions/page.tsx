'use client'

import React, { useState } from 'react'
import Link from 'next/link'

type Tab = 'benefits' | 'process'

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('benefits')

  return (
    <div className="flex flex-1 justify-center px-4 sm:px-8 md:px-20 lg:px-40 py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <main className="flex flex-col gap-16 md:gap-24">
          {/* Hero Section */}
          <div className="my-10 @container">
            <div className="@[480px]:p-4">
              <div
                className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-start justify-end px-4 pb-10 @[480px]:px-10"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(17, 17, 24, 0.1) 0%, rgba(17, 17, 24, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCNM-PVXFDo5tvGHgrGnnNSJtLqA3uOxX-adZPc-wA2F35UrcCMZNdeYsYvYLiLaNit93_-ANCMkLor2WHC89BlqOJ9fgojRdMcMecJw0N07UpvH5LGGZztymq1GiQJJcl5dkLLLLPqzvE_IVxAzPCnRFo5PH-SoBl5-rMPFopkMg6A4Znlns2Oda5nvUL8N4BkasqOHqpteBFnDaw3drEhGG_2WLiMVBGmBb4X6Vts-6HQ2Gna4oL_WZPZtPoSI00quFcGNm11Pw")',
                }}
                aria-label="Abstract background with flowing lines of light, representing data and neural networks"
              >
                <div className="flex flex-col gap-2 text-left max-w-3xl">
                  <h1 className="font-display text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                    Transforming Business with Intelligent Solutions
                  </h1>
                  <h2 className="text-white/90 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">
                    Harness the power of AI to automate, innovate, and lead your industry. Arcway
                    Nexus delivers intelligent solutions tailored for tomorrow&apos;s challenges.
                  </h2>
                </div>
                <Link
                  href="/contact"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] transition-colors"
                >
                  <span className="truncate">Start Your AI Transformation</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Section Header */}
          <h2 className="font-display text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Core Focus: AI Integration
          </h2>

          {/* Tabs */}
          <div className="pb-3">
            <div className="flex border-b border-white/10 px-4 gap-8">
              <button
                onClick={() => setActiveTab('benefits')}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors ${
                  activeTab === 'benefits'
                    ? 'border-b-primary text-white'
                    : 'border-b-transparent text-white/60 hover:text-white'
                }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em]">Benefits</p>
              </button>
              <button
                onClick={() => setActiveTab('process')}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors ${
                  activeTab === 'process'
                    ? 'border-b-primary text-white'
                    : 'border-b-transparent text-white/60 hover:text-white'
                }`}
              >
                <p className="text-sm font-bold leading-normal tracking-[0.015em]">Process</p>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'benefits' && (
            <div className="flex flex-col gap-10 px-4 py-10 @container">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <h1 className="font-display text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                    Unlock Your Competitive Advantage
                  </h1>
                  <p className="text-white/80 text-base font-normal leading-normal max-w-[720px]">
                    Integrating AI into your operations drives efficiency, provides deeper
                    data-driven insights, and creates a significant competitive advantage in the
                    market.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] w-fit transition-colors"
                >
                  <span className="truncate">Explore AI Solutions</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-0">
                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">
                      Increased Efficiency
                    </h2>
                    <p className="text-white/60 text-sm font-normal leading-normal">
                      Automate complex processes and reduce manual overhead to boost productivity
                      across your organization.
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-3xl">monitoring</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">
                      Data-Driven Insights
                    </h2>
                    <p className="text-white/60 text-sm font-normal leading-normal">
                      Leverage machine learning to uncover hidden patterns and make smarter,
                      predictive business decisions.
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="text-primary">
                    <span className="material-symbols-outlined text-3xl">emoji_events</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-white text-base font-bold leading-tight">
                      Competitive Advantage
                    </h2>
                    <p className="text-white/60 text-sm font-normal leading-normal">
                      Stay ahead of the curve with cutting-edge technology that anticipates market
                      trends and customer needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="flex flex-col gap-10 px-4 py-10 @container">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <h1 className="font-display text-white tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                    Our Structured AI Integration Journey
                  </h1>
                  <p className="text-white/80 text-base font-normal leading-normal max-w-[720px]">
                    We follow a meticulous, phased approach to ensure seamless AI integration,
                    delivering transformative results with precision and strategic alignment.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] w-fit transition-colors"
                >
                  <span className="truncate">Discuss Your Project</span>
                </Link>
              </div>

              {/* Process Steps Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-0">
                {/* Step 1 */}
                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                      1
                    </div>
                    <h2 className="text-white text-base font-bold leading-tight">
                      Discovery & Strategy
                    </h2>
                  </div>
                  <p className="text-white/60 text-sm font-normal leading-normal pt-2">
                    Collaborative workshops to understand your goals, challenges, and data
                    landscape, culminating in a strategic AI roadmap.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                      2
                    </div>
                    <h2 className="text-white text-base font-bold leading-tight">
                      Development & Modeling
                    </h2>
                  </div>
                  <p className="text-white/60 text-sm font-normal leading-normal pt-2">
                    Building and training custom AI models tailored to your specific use case,
                    leveraging state-of-the-art algorithms.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                      3
                    </div>
                    <h2 className="text-white text-base font-bold leading-tight">
                      Integration & Testing
                    </h2>
                  </div>
                  <p className="text-white/60 text-sm font-normal leading-normal pt-2">
                    Seamlessly integrating the AI solution into your existing systems and conducting
                    rigorous testing for performance and accuracy.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="flex flex-1 gap-3 rounded-lg border border-white/10 bg-[#1C1B27] p-4 flex-col">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-sm">
                      4
                    </div>
                    <h2 className="text-white text-base font-bold leading-tight">
                      Deployment & Optimization
                    </h2>
                  </div>
                  <p className="text-white/60 text-sm font-normal leading-normal pt-2">
                    Go-live with the AI solution, followed by continuous monitoring and optimization
                    to ensure sustained value and ROI.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Additional Solutions Section */}
          <h2 className="font-display text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-10">
            Additional Solutions
          </h2>

          {/* Secondary Solution Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 py-8">
            <div className="group flex flex-col gap-4 rounded-xl border border-white/10 bg-[#1C1B27] p-6 hover:border-primary/50 transition-colors">
              <div className="text-primary">
                <span className="material-symbols-outlined text-4xl">settings_applications</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-white text-xl font-bold">Automation Systems</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  Streamline your workflows and eliminate repetitive manual tasks with our
                  intelligent automation platforms, freeing up your team to focus on high-value
                  initiatives.
                </p>
              </div>
              <Link
                href="/contact"
                className="text-primary text-sm font-bold mt-auto pt-2 flex items-center gap-2 group-hover:underline"
              >
                Learn More{' '}
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="group flex flex-col gap-4 rounded-xl border border-white/10 bg-[#1C1B27] p-6 hover:border-primary/50 transition-colors">
              <div className="text-primary">
                <span className="material-symbols-outlined text-4xl">code</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-white text-xl font-bold">Custom Software</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  We design and build bespoke software applications from the ground up, perfectly
                  tailored to your unique business challenges and operational requirements.
                </p>
              </div>
              <Link
                href="/contact"
                className="text-primary text-sm font-bold mt-auto pt-2 flex items-center gap-2 group-hover:underline"
              >
                Learn More{' '}
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

