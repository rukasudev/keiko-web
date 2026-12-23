'use client'

import { SUPPORT_URL } from '@/lib/site'
import { Button } from './ui/button'
import { LanguageSelect } from './language-select'
import { FocusEvent, useContext, useEffect, useRef, useState } from 'react'
import { I18nContext } from '@/providers/i18nProvider'

export type NavItem = { href: string; label: string }

const WIDE = '(min-width: 768px)'

function NavLink({
  item: { href, label },
  className,
  onClick,
}: {
  item: NavItem
  className: string
  onClick?: () => void
}) {
  const link = { href, className, onClick }
  if (!href.startsWith('http')) return <a {...link}>{label}</a>
  return (
    <a {...link} target="_blank" rel="noreferrer noopener">
      {label}
    </a>
  )
}

export const Navbar = ({
  items,
  action,
}: {
  items: NavItem[]
  action?: NavItem
}) => {
  const { i18n } = useContext(I18nContext)
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  const handleBlur = ({ currentTarget, relatedTarget }: FocusEvent) => {
    if (relatedTarget && !currentTarget.contains(relatedTarget))
      setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return
    const wide = window.matchMedia(WIDE)
    const close = () => setIsOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [isOpen])

  const support = { href: SUPPORT_URL, label: i18n.navbar.support }
  const highlight = action ?? support

  return (
    <div className="md:px-4 lg:px-8">
      <nav
        className="flex justify-between items-center md:pt-4 text-white relative"
        onBlur={handleBlur}
      >
        {/* Botão para telas menores */}
        <button
          ref={toggle}
          type="button"
          className="container m-0 h-20 w-20 rounded-lg md:hidden z-50"
          onClick={handleClick}
          aria-label={isOpen ? i18n.navbar.closeMenu : i18n.navbar.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <div className="grid justify-items-center gap-1.5">
            <span
              className={`h-1 w-8 rounded-full bg-white transition duration-200 ${isOpen ? 'rotate-45 translate-y-2.5' : ''}`}
            ></span>
            <span
              className={`h-1 w-8 rounded-full bg-white transition duration-200 ${isOpen ? 'scale-x-0' : ''}`}
            ></span>
            <span
              className={`h-1 w-8 rounded-full bg-white transition duration-200 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}
            ></span>
          </div>
        </button>
        <LanguageSelect />

        {/* Camada de fundo com efeito de desfoque */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black opacity-50 backdrop-blur-md z-30"
            onClick={handleClick}
          />
        )}

        {/* Navbar para telas menores */}
        <div
          id="mobile-menu"
          className={`fixed top-0 left-0 h-full bg-keiko-orange transition-[transform,visibility] duration-300 motion-reduce:translate-x-0 motion-reduce:transition-[opacity,visibility] md:hidden ${isOpen ? 'translate-x-0' : 'invisible -translate-x-[calc(100%+1px)] motion-reduce:opacity-0'} flex flex-col pl-8 items-start justify-center w-3/4 z-40`}
        >
          <ul className="flex flex-col space-y-6">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  item={item}
                  className="font-semibold text-lg text-white"
                  onClick={handleClick}
                />
              </li>
            ))}
            {action && (
              <li>
                <NavLink
                  item={support}
                  className="font-semibold text-lg text-white"
                  onClick={handleClick}
                />
              </li>
            )}
            <li>
              <Button className="bg-keiko-bg-primary p-2 font-bold" asChild>
                <NavLink
                  item={highlight}
                  className="w-full text-white"
                  onClick={handleClick}
                />
              </Button>
            </li>
          </ul>
        </div>

        {/* Navbar para telas médias e maiores */}
        <ul className="hidden md:flex md:flex-row space-x-3 lg:space-x-6 items-center text-sm lg:text-base">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                item={item}
                className="block py-2 font-semibold text-nowrap"
              />
            </li>
          ))}
          {action && (
            <li className="hidden lg:block">
              <NavLink
                item={support}
                className="block py-2 font-semibold text-nowrap"
              />
            </li>
          )}
          <li>
            <Button
              className="bg-keiko-orange p-2 font-bold hover:bg-[#ee8527]"
              asChild
            >
              <NavLink item={highlight} className="w-full" />
            </Button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
