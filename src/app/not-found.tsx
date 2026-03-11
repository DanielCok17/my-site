'use client'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function NotFoundContent() {
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sk' ? 'sk' : 'en'

  const texts = {
    en: {
      title: '404 - Page Not Found',
      description: 'Sorry, the page you are looking for does not exist.',
      back: 'Go back home',
    },
    sk: {
      title: '404 - Stránka nenájdená',
      description: 'Ospravedlňujeme sa, požadovaná stránka neexistuje.',
      back: 'Späť na domov',
    },
  }

  const t = texts[lang]

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
      <h1 className="text-neutral text-4xl font-bold mb-4">{t.title}</h1>
      <p className="text-primary-content mb-8">{t.description}</p>
      <a
        href="/"
        className="bg-accent rounded-lg px-6 py-3 text-sm font-semibold text-[#00071E] transition-all duration-200 hover:opacity-90"
      >
        {t.back}
      </a>
    </div>
  )
}

export default function NotFound() {
  return (
    <Suspense fallback={null}>
      <NotFoundContent />
    </Suspense>
  )
}
