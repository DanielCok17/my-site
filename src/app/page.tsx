import ContactSection from '@/components/Contact/ContactSection'
import Hero from '@/components/Hero/Hero'
import ProjectSection from '@/components/Projects/ProjectSection'
import { getAllProjects } from '@/services'
import CareerTimeline from '@/components/CareerTimeline'
import { Suspense } from 'react'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://danielcok.com/#person',
      name: 'Daniel Cok',
      url: 'https://danielcok.com',
      jobTitle: 'AI Entrepreneur & Full-Stack Developer',
      description:
        'AI entrepreneur from Slovakia. Founder of SmartLex (AI legal assistant), Prebi (AI voice assistant), and BeRelevant (GEO platform). Teaching 1200+ kids to code.',
      email: 'cokydano@gmail.com',
      telephone: '+421917387255',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Business Inquiries',
        email: 'cokydano@gmail.com',
        telephone: '+421917387255',
        availableLanguage: ['en', 'sk'],
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nitra',
        addressCountry: 'SK',
      },
      sameAs: [
        'https://www.linkedin.com/in/daniel-cok-45a3b6250/',
        'https://github.com/DanielCok17',
        'https://www.instagram.com/daniel_cok_/',
        'https://smartlex.sk',
        'https://prebi.eu',
        'https://berelevant.now',
        'https://www.mladiprogramatori.sk',
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Slovak University of Technology in Bratislava',
        department: 'Faculty of Informatics and Information Technologies',
      },
      knowsAbout: [
        'Artificial Intelligence',
        'Legal Tech',
        'Voice AI',
        'Generative Engine Optimization',
        'Full-Stack Development',
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'RAG',
        'LangChain',
      ],
      nationality: {
        '@type': 'Country',
        name: 'Slovakia',
      },
      worksFor: [
        {
          '@type': 'Organization',
          name: 'Mladí programátori s.r.o.',
          url: 'https://www.mladiprogramatori.sk',
          foundingDate: '2022',
          areaServed: 'Slovakia',
        },
        {
          '@type': 'Organization',
          name: 'VAYBR s.r.o.',
          foundingDate: '2023',
          areaServed: ['Slovakia', 'Czech Republic'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://danielcok.com/#website',
      url: 'https://danielcok.com',
      name: 'Daniel Cok - AI Entrepreneur',
      publisher: { '@id': 'https://danielcok.com/#person' },
      inLanguage: ['en', 'sk'],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'SmartLex',
      url: 'https://smartlex.sk',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Legal Tech',
      description:
        'AI legal assistant for Slovak lawyers. Analyzes legal questions and identifies relevant laws and case law. 25,000+ laws, 30,000+ court decisions, 91% accuracy validated by lawyers, 150+ users.',
      creator: { '@id': 'https://danielcok.com/#person' },
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'EUR',
      },
      featureList: [
        'Legal question analysis',
        'Law search across 25,000+ Slovak laws',
        'Case law search across 30,000+ court decisions',
        'AI-powered legal research',
        'Slovak language support',
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.6',
        ratingCount: '150',
        bestRating: '5',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Prebi',
      url: 'https://prebi.eu',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Business Communication',
      description:
        'AI voice assistant that answers phone calls for businesses 24/7. Handles reservations, customer inquiries, and routing. Supports phone, WhatsApp, SMS, and email.',
      creator: { '@id': 'https://danielcok.com/#person' },
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'EUR',
      },
      featureList: [
        '24/7 AI phone answering',
        'Reservation handling',
        'Customer inquiry routing',
        'WhatsApp, SMS, email support',
        'Slovak and Czech language support',
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        reviewCount: '47',
        bestRating: '5',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'BeRelevant',
      url: 'https://berelevant.now',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Marketing',
      description:
        'GEO (Generative Engine Optimization) platform for monitoring and optimizing brand visibility in AI search engines like ChatGPT, Perplexity, Claude, Google AI Overviews, and Gemini. Tracks brand mentions, share of voice, and 25+ optimization factors across 50+ countries.',
      creator: { '@id': 'https://danielcok.com/#person' },
      operatingSystem: 'Web',
      featureList: [
        'AI search engine monitoring',
        'Brand mention tracking',
        'Share of voice analytics',
        '25+ optimization factors',
        '50+ country coverage',
        'ChatGPT, Perplexity, Claude, Gemini tracking',
      ],
    },
  ],
}

async function getTranslations(section: string, lang: 'en' | 'sk') {
  return (await import(`@/messages/${section}.${lang}.json`)).default
}

export default async function Home(props: { searchParams: Promise<{ lang?: string }> }) {
  const searchParams = await props.searchParams
  const lang = searchParams.lang === 'sk' ? 'sk' : 'en'

  const [projects, heroT, projectsT, careerT, contactT] = await Promise.all([
    getAllProjects(),
    getTranslations('hero', lang),
    getTranslations('projects', lang),
    import(`@/messages/career.${lang}.json`).then(m => m.default),
    getTranslations('contact', lang),
  ])

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={null}>
        <Hero t={heroT} lang={lang} />
      </Suspense>
      <div className="mx-auto my-8 max-w-[1200px] px-4 md:my-[3.75rem]">
        <ProjectSection projects={projects} t={projectsT} lang={lang} />
        <CareerTimeline messages={careerT} />
        <Suspense fallback={null}>
          <ContactSection t={contactT} />
        </Suspense>
      </div>
    </main>
  )
}
