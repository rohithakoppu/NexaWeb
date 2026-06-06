'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MagnifyingGlass, ShoppingBag, List, X } from '@phosphor-icons/react'
import { useCartStore } from '@/lib/store'

const NAV_LINKS = [
  { href: '/',            label: 'Home' },
  { href: '/about',       label: 'About' },
  { href: '/collection',  label: 'Collection' },
  { href: '/ingredients', label: 'Ingredients' },
  { href: '/contact',     label: 'Contact' },
]

/* ── Ornamental emblem matching the reference logo decoration ── */
function LogoEmblem({ color = '#C9A961' }: { color?: string }) {
  return (
    <svg width="28" height="22" viewBox="0 0 56 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Central vertical stem */}
      <line x1="28" y1="4"  x2="28" y2="40" stroke={color} strokeWidth="1.2" />
      {/* Top petal */}
      <path d="M28 4 C22 4 18 10 28 14 C38 10 34 4 28 4Z" fill={color} opacity="0.85"/>
      {/* Left petal */}
      <path d="M28 22 C28 14 20 12 16 18 C20 26 28 26 28 22Z" fill={color} opacity="0.75"/>
      {/* Right petal */}
      <path d="M28 22 C28 14 36 12 40 18 C36 26 28 26 28 22Z" fill={color} opacity="0.75"/>
      {/* Lower left */}
      <path d="M28 28 C26 24 18 24 16 30 C18 36 26 34 28 28Z" fill={color} opacity="0.60"/>
      {/* Lower right */}
      <path d="M28 28 C30 24 38 24 40 30 C38 36 30 34 28 28Z" fill={color} opacity="0.60"/>
      {/* Base dot */}
      <circle cx="28" cy="40" r="2" fill={color} opacity="0.80"/>
    </svg>
  )
}

export default function Navbar() {
  const pathname     = usePathname()
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const itemCount = useCartStore((s) => s.itemCount())

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-md shadow-[0_1px_20px_rgba(44,44,44,0.07)]'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        {/* Thin rose-gold top bar */}
        <div
          className="h-[2px] w-full"
          style={{ background: 'linear-gradient(90deg, transparent 0%, #D4A574 30%, #C9A961 50%, #D4A574 70%, transparent 100%)' }}
        />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 items-center h-[72px]">

            {/* ── Logo (left) ── */}
            <Link href="/" className="flex flex-col items-center w-fit group">
              <LogoEmblem color="#C9A961" />
              <span className="font-playfair text-[17px] font-semibold text-charcoal tracking-[0.12em] leading-none mt-1 group-hover:text-rose-gold transition-colors duration-300">
                NEXAWEB
              </span>
              <span className="font-inter text-[8px] tracking-[0.28em] text-taupe uppercase leading-none mt-[3px]">
                PERFUME
              </span>
            </Link>

            {/* ── Nav (center) ── */}
            <nav className="hidden lg:flex items-center justify-center gap-8">
              {NAV_LINKS.map(({ href, label }) => {
                const active = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative font-inter text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 pb-0.5 group ${
                      active ? 'text-rose-gold' : 'text-charcoal/70 hover:text-charcoal'
                    }`}
                  >
                    {label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[1.5px] transition-all duration-300 ${
                        active
                          ? 'w-full bg-rose-gold'
                          : 'w-0 bg-rose-gold group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              })}
            </nav>

            {/* ── Icons (right) ── */}
            <div className="flex items-center justify-end gap-5">
              <button className="text-charcoal/60 hover:text-charcoal transition-colors duration-200" aria-label="Search">
                <MagnifyingGlass size={17} weight="light" />
              </button>

              <Link
                href="/cart"
                className="relative text-charcoal/60 hover:text-charcoal transition-colors duration-200 flex items-center"
                aria-label="Cart"
              >
                <ShoppingBag size={17} weight="light" />
                <span className="ml-1 font-inter text-[10px] text-charcoal/60">{itemCount}</span>
              </Link>

              {/* Mobile hamburger */}
              <button
                className="lg:hidden text-charcoal/60 hover:text-charcoal transition-colors duration-200"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={19} weight="light" /> : <List size={19} weight="light" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col transition-all duration-500 pt-[76px] ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex-1 flex flex-col justify-center items-center gap-9 px-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-playfair text-3xl font-normal transition-colors duration-300 ${
                pathname === href ? 'text-rose-gold' : 'text-charcoal hover:text-rose-gold'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="pb-10 text-center border-t border-border-light pt-6">
          <p className="font-inter text-xs tracking-widest uppercase text-muted">hello@nexaweb.com</p>
        </div>
      </div>
    </>
  )
}
