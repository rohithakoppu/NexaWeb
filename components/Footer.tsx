'use client'

import Link from 'next/link'
import { InstagramLogo, TiktokLogo, FacebookLogo, PinterestLogo } from '@phosphor-icons/react'

function LogoEmblem() {
  return (
    <svg width="22" height="18" viewBox="0 0 56 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <line x1="28" y1="4"  x2="28" y2="40" stroke="#C9A961" strokeWidth="1.2" />
      <path d="M28 4 C22 4 18 10 28 14 C38 10 34 4 28 4Z"         fill="#C9A961" opacity="0.85"/>
      <path d="M28 22 C28 14 20 12 16 18 C20 26 28 26 28 22Z"    fill="#C9A961" opacity="0.75"/>
      <path d="M28 22 C28 14 36 12 40 18 C36 26 28 26 28 22Z"    fill="#C9A961" opacity="0.75"/>
      <path d="M28 28 C26 24 18 24 16 30 C18 36 26 34 28 28Z"    fill="#C9A961" opacity="0.60"/>
      <path d="M28 28 C30 24 38 24 40 30 C38 36 30 34 28 28Z"    fill="#C9A961" opacity="0.60"/>
      <circle cx="28" cy="40" r="2"                               fill="#C9A961" opacity="0.80"/>
    </svg>
  )
}

const QUICK_LINKS    = ['Home','About','Collection','Ingredients','Contact','Returns']
const CUSTOMER_CARE  = ['FAQ','Shipping & Delivery','Returns & Refunds','Terms & Conditions','Privacy Policy']
const HELP           = ['Track Your Order','My Account','Wishlist','Store Locator']

export default function Footer() {

  return (
    <footer style={{ background: '#111010' }} className="text-white">

      {/* Main grid */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Col 1: Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex flex-col items-start mb-5 group">
              <LogoEmblem />
              <span className="font-playfair text-[16px] font-semibold text-white tracking-[0.12em] leading-none mt-1 group-hover:text-rose-gold transition-colors duration-300">
                NEXAWEB
              </span>
              <span className="font-inter text-[7.5px] tracking-[0.26em] text-white/40 uppercase mt-[3px]">
                PERFUME
              </span>
            </Link>
            <p className="font-inter text-[12.5px] text-white/45 leading-[1.72] mb-5">
              Luxury fragrances crafted to elevate your everyday and inspire unforgettable moments.
            </p>
            <div className="flex items-center gap-4">
              {[FacebookLogo, InstagramLogo, TiktokLogo, PinterestLogo].map((Icon, i) => (
                <button
                  key={i}
                  className="text-white/35 hover:text-rose-gold transition-colors duration-200"
                  aria-label="Social"
                >
                  <Icon size={16} weight="light" />
                </button>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-inter text-[9px] tracking-[0.24em] uppercase text-white/35 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-[10px]">
              {QUICK_LINKS.map((label) => (
                <li key={label}>
                  <Link href="#" className="font-inter text-[12.5px] text-white/55 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="font-inter text-[9px] tracking-[0.24em] uppercase text-white/35 mb-5">
              Customer Care
            </h4>
            <ul className="space-y-[10px]">
              {CUSTOMER_CARE.map((label) => (
                <li key={label}>
                  <Link href="#" className="font-inter text-[12.5px] text-white/55 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Help */}
          <div>
            <h4 className="font-inter text-[9px] tracking-[0.24em] uppercase text-white/35 mb-5">
              Help
            </h4>
            <ul className="space-y-[10px]">
              {HELP.map((label) => (
                <li key={label}>
                  <Link href="#" className="font-inter text-[12.5px] text-white/55 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div>
            <h4 className="font-inter text-[9px] tracking-[0.24em] uppercase text-white/35 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Phone',   value: '+1 (234) 567-8900' },
                { label: 'Email',   value: 'hello@nexaweb.com' },
                { label: 'Address', value: '123 Fragrance Lane\nNew York, NY 10001' },
              ].map(({ label, value }) => (
                <li key={label} className="flex gap-3 items-start">
                  <span className="font-inter text-[10px] text-white/30 uppercase tracking-widest shrink-0 mt-[1px]">{label[0]}</span>
                  <span className="font-inter text-[12.5px] text-white/55 whitespace-pre-line">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-inter text-[11px] text-white/28">
            &copy; 2025 NEXAWEB Perfume. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy','Terms','Cookies'].map((t) => (
              <Link key={t} href="#" className="font-inter text-[11px] text-white/28 hover:text-white/60 transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}
