'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineSceneBasic() {
  return (
    <Card
      role="region"
      aria-label="Hero"
      className="w-full min-h-screen md:h-screen rounded-none border-0 bg-black/[0.96] relative overflow-hidden flex flex-col md:flex-row"
    >
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* Left content */}
      <div className="flex-1 p-12 md:p-16 lg:p-20 relative z-10 flex flex-col justify-center">

        {/* Primary headline */}
        <h1 className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent
          bg-gradient-to-b from-neutral-50 to-neutral-400">
          Mytosis AI
        </h1>

        {/* Sub-headline */}
        <p className="mt-3 text-lg md:text-xl font-normal text-neutral-400">
          Hotel Infrastructure by Blackcrest Scaling
        </p>

        {/* Body copy — third priority, smaller, dimmer */}
        <p className="mt-6 text-neutral-500 text-sm max-w-xs leading-relaxed">
          Missed calls become Booking.com reservations. OTA commissions
          consume margins you can&apos;t recover. Front desks handle everything —
          and fail everything simultaneously.
        </p>

        <p className="mt-2 text-neutral-400 text-sm max-w-xs font-medium">
          Mytosis installs AI voice and chat agents that stop the bleed.
        </p>

        {/* Floating premium CTA */}
        <div className="mt-10">
          <a href="#contact" className="
            group relative inline-flex items-center gap-2
            px-6 py-3 text-sm font-medium text-white
            rounded-full
            border border-white/20
            bg-white/5
            backdrop-blur-sm
            hover:bg-white/10 hover:border-white/40
            transition-all duration-300 ease-out
            shadow-[0_0_20px_rgba(255,255,255,0.05)]
            hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]
          ">
            Request Early Access
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>

          <a href="#roi" className="ml-6 text-sm text-neutral-500 hover:text-neutral-300
            transition-colors duration-200 border-none outline-none bg-transparent
            p-0 cursor-pointer inline-block">
            See the math &darr;
          </a>
        </div>

        {/* Stat strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.06]
          flex gap-10 flex-wrap">

          <div>
            <p className="text-2xl font-bold text-neutral-100">30&ndash;40%</p>
            <p className="text-[10px] tracking-widest uppercase text-neutral-600 mt-1">
              Calls go unanswered
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-neutral-100">15&ndash;25%</p>
            <p className="text-[10px] tracking-widest uppercase text-neutral-600 mt-1">
              OTA commission rate
            </p>
          </div>

          <div>
            <p className="text-2xl font-bold text-neutral-100">21.8%</p>
            <p className="text-[10px] tracking-widest uppercase text-neutral-600 mt-1">
              OTA cancellation rate
            </p>
          </div>

        </div>

      </div>

      {/* Right content */}
      <div className="relative h-[400px] md:h-auto md:flex-1" aria-hidden="true">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
      </div>
    </Card>
  )
}
