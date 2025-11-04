import React from 'react'

const features = [
  {
    icon: 'lightbulb',
    title: 'Innovation',
    desc: 'Pioneering the future of software with creative and forward-thinking solutions.',
  },
  {
    icon: 'electric_bolt',
    title: 'Efficiency',
    desc: 'Streamlining your operations for maximum productivity and resource optimization.',
  },
  {
    icon: 'psychology',
    title: 'Intelligence',
    desc: 'Embedding smart algorithms to provide data-driven insights and decision-making.',
  },
  {
    icon: 'smart_toy',
    title: 'Automation',
    desc: 'Automating repetitive tasks to free up your team for more critical work.',
  },
]

const solutions = [
  {
    title: 'AI Integration',
    description:
      'Seamlessly embed artificial intelligence into your existing infrastructure to unlock new capabilities.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBrWBjpHzkq5y5uVKh1sSOKyntH6RHdQwzIk_RnD1Yzbv9l6rP8lcW7S3u5dsxO8QgyQ3JLy8KrRpD9fZlntaUz6hvbt5nlKuBY--iXEKauHK8xMdlq4JUY5wgbwuy2iqna4VwjoglTK3NIQw_GiUs3u8020f0HZaI8tHDx7cw_NMicv4ytJAunWESBYuKX10cHDcc5GTYnvbGw4CAwzfPeutrHE1oSj7QBeI5V8sGOXduHsQkGwW2N6F9rfDpX0wxbuPoBuDD4rQ',
    alt: 'Glowing abstract digital brain representing artificial intelligence',
  },
  {
    title: 'Automation Systems',
    description:
      'Develop and deploy robust automation workflows that handle complex tasks with precision and speed.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIt1Stfy44bh0AFaHZtHW-4ueNc_Zyk0UJEyy8kYYEQKN4P5Q3HqelXcyJA81VhrRDwfZuh95FU4_xto2EfFMBf1ZG-0Z3LPamOzqhfqi4K8CF-LyT6a0wmQMAd26H9yjQIeAdi3nkR5_3pPXHSln78AeiL9Ruhft7hZ8MW7CUwxc5OzVwDmejun205j28QQBKFpDNYfApu8zP_2_UN47NDRkZxzaUv_FT44s_eqO2uiQ-zGJ4TuEdF1BRlWFr56GRv292c7iALw',
    alt: 'Interconnected gears and cogs in a digital interface, symbolizing automation',
  },
  {
    title: 'Custom Software',
    description:
      'Build tailor-made software solutions from the ground up to meet your unique business challenges.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1rAHoULA8JaadZIQlybiI8gr7kU_Dx4-CWkecA9pyRIj6W5PlVZvgJtt7narQOSjo2yKaBPJYaiQh_IL6jYXA4pmZ5qHaypleB4R3Yy4dZxfR8HAqsZMuWH8XqgffRudbotlCNl1Nikt0BNrh3DWbd5kWhNv5oo98Lq2cKQi3NoWMNrZXMHcWszzaJpIdTGnA_WuZUjozw6zKffwhouCfRs91UFSvewuQoaiBD2l08OoydVSAUfVX3fiEEsT7R2ixJ4LM48nuQg',
    alt: 'Lines of code on a screen with a futuristic overlay',
  },
]

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 @container">
          <div className="flex flex-col gap-4">
            <h2 className="text-white text-[32px] font-bold leading-tight">
              We Build Smarter Software
          </h2>
            <p className="text-white/80 text-base max-w-[720px]">
              Our focus is on integrating cutting-edge AI and automation to
              create intelligent, efficient, and innovative software
              solutions tailored to your business needs.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
            {features.map((item, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#1c1b27] p-4"
              >
                <div className="text-primary">
                  <span className="material-symbols-outlined text-3xl">
                    {item.icon}
                  </span>
                </div>
                <h3 className="text-white text-base font-bold">
                  {item.title}
                </h3>
                <p className="text-[#9e9cba] text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Solutions Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Our Expertise
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 p-4">
            {solutions.map((solution, i) => (
            <div
                key={i}
                className="flex flex-col gap-3 pb-3 rounded-xl border border-white/10 bg-[#1c1b27] p-4 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20"
            >
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                  style={{ backgroundImage: `url("${solution.image}")` }}
                  role="img"
                  aria-label={solution.alt}
                />
                <div>
                  <p className="text-white text-base font-medium leading-normal">
                    {solution.title}
                  </p>
                  <p className="text-[#9e9cba] text-sm font-normal leading-normal">
                    {solution.description}
                  </p>
                </div>
            </div>
          ))}
          </div>
        </div>
      </div>

      {/* Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="@container flex flex-col md:flex-row items-center gap-10 px-4 py-10 rounded-xl bg-[#1c1b27] border border-white/10">
          <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
            <h2 className="text-white text-2xl font-bold leading-tight @[480px]:text-3xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
              Our Automation Chatbot is Ready
            </h2>
            <p className="text-white/80 text-base font-normal leading-normal">
              Enhance your customer experience with our intelligent chatbot,
              designed for seamless interaction and instant support.
            </p>
            <ul className="space-y-3 text-left mt-4">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                <span className="text-white/90">24/7 Automated Support</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                <span className="text-white/90">
                  Instant, Accurate Responses
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                <span className="text-white/90">
                  Easy Integration with Your Systems
                </span>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full max-w-md">
            <img
              alt="A mockup of a chatbot interface on a laptop screen showing a conversation."
              className="rounded-lg shadow-2xl shadow-primary/20 w-full h-auto object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdsf8wvVlulCTaje6PzOqmkhEBegUsqCXkEINjM2Bw8cV6h3sVYgzR4AtrE-8cwAU13Qv7bvqD8hrT59ACGDy7t2d6degCQU2sl7kOB8FxNe0lNMzArYzyVg_IeEjjXViRPHbF6AAKKpCRuNrOHNGVyuDD7o25twrFwMVAnwmamjW0z_3rybcIhf4ewpdki2osTPWNO3wDW_CbUDoiNzpCZs1-rbE8MBEjoHIvEnH_A1iGsXD8kLAruVIPnygxRwkSHw4uq2HdEQ"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

