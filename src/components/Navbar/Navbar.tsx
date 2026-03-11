'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { BurgerIcon, CloseIcon } from '../../utils/icons'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { getTranslations } from '@/utils/i18n'

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sk' ? 'sk' : 'en'
  const [t, setT] = useState<any>(null)

  useEffect(() => {
    getTranslations('navbar', lang).then(setT)
  }, [lang])

  const toggleMenu = () => {
    setIsVisible(!isVisible)
  }

  const navItems = t ? [
    { label: t.home, href: '/' },
    { label: t.projects, href: '/#projects' },
    { label: t.contact, href: '/#contact' },
  ] : []

  return (
    <nav className="bg-primary border-border h-16 overflow-hidden border-b">
      <div className="mx-auto flex h-full w-dvw max-w-[1200px] items-center justify-between px-4 py-1">
        <div className="flex items-center gap-6">
          <Link href="/">
            <div className="animate-fade-up text-primary-content relative flex items-center gap-3 transition-all duration-300 md:static">
              <Logo />
              <span className="text-neutral font-semibold tracking-tight">Daniel Cok</span>
            </div>
          </Link>
        </div>

        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isVisible ? (
              <CloseIcon className="text-primary-content" />
            ) : (
              <BurgerIcon className="text-primary-content" />
            )}
          </button>
        </div>

        <ul
          className={`${isVisible ? 'flex' : 'hidden'} animate-fade-in bg-primary absolute top-16 left-0 z-10 h-dvh w-dvw flex-col md:static md:top-0 md:flex md:h-full md:w-auto md:flex-row items-center gap-1`}>
          {navItems.map(({ label, href }) => (
            <li
              key={href}
              onClick={() => setIsVisible(false)}
              className="flex items-center px-4 text-2xl md:text-sm lg:px-6">
              <Link
                href={href}
                className={`text-primary-content hover:text-accent w-full py-7 transition-colors duration-150 md:py-0 ${pathname === href ? 'text-neutral' : ''}`}>
                {label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <LanguageSwitcher />
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
