'use client'
import useRoleSwitcher from '@/hooks/useRoleSwitcher'
import useRotatingAnimation from '@/hooks/useRotatingAnimation'
import Image from 'next/image'
import { HeroImage } from '../../utils/images'
import Ellipse from './Ellipse'

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

interface HeroProps {
  t: any
  lang: string
}

const Hero = ({ t }: HeroProps) => {
  const ellipseRef = useRotatingAnimation()
  const role = useRoleSwitcher({ roles: t?.role || [] })

  return (
    <section className="bg-primary bg-small-glow bg-small-glow-position md:bg-large-glow-position lg:bg-large-glow min-h-[calc(dvh-4rem)] bg-no-repeat">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-4 px-4 pt-16 pb-12 md:grid-cols-2 lg:py-8 lg:px-4">
        <div className="flex min-h-48 flex-col justify-between lg:min-h-56 lg:max-w-[33.75rem]">
          <h1>
            <span className="text-neutral mb-3 block text-4xl font-bold tracking-tight md:text-5xl">{t.greeting}</span>
            <span className="text-accent block text-2xl font-semibold md:text-3xl">{role}</span>
          </h1>

          <h2 className="text-primary-content mt-4 text-lg leading-relaxed">
            {t.subtitle}
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              aria-label={t.hireMeAria}
              className="bg-accent min-w-36 cursor-pointer rounded-lg px-6 py-3 text-center text-sm font-semibold text-[#00071E] transition-all duration-200 hover:opacity-90"
              onClick={() => {
                if (typeof window !== 'undefined' && window.gtag) {
                  window.gtag('event', 'hire_me_click', {
                    event_category: 'engagement',
                    event_label: 'Hero Hire Me',
                  });
                }
              }}
            >
              {t.hireMe}
            </a>
            <a
              href="https://www.linkedin.com/in/daniel-cok-45a3b6250/"
              aria-label={t.linkedinAria}
              className="text-neutral border-border cursor-pointer rounded-lg border px-6 py-3 text-sm font-medium transition-all duration-200 hover:border-accent hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.linkedin}
            </a>
          </div>
        </div>

        <div className="flex min-h-[18.75rem] items-center justify-center lg:min-h-[35rem]">
          <div className="text-accent relative size-56 sm:size-60 md:size-[20rem] lg:size-[25.75rem]">
            <Image
              src={HeroImage}
              fill={true}
              priority={true}
              sizes="(min-width: 1024px) 25.75rem, (min-width: 768px) 20rem, (min-width: 640px) 15rem, 14rem"
              alt={t.altText}
              className="object-contain p-7"
            />
            <Ellipse
              ref={ellipseRef}
              className="absolute top-0 left-0 size-56 transition-transform duration-500 ease-out sm:size-60 md:size-[20rem] lg:size-[25.75rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
