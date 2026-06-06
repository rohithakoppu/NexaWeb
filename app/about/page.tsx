import Image from 'next/image'
import { Metadata } from 'next'
import { ABOUT_HERO, ABOUT_LIFE } from '@/lib/data'

export const metadata: Metadata = { title: 'About — NEXAWEB PERFUME' }

const VALUES = [
  { label: 'Sourcing',       text: 'We partner with small-scale farmers and artisan distillers worldwide — from the rose fields of Grasse to the oud forests of Assam.' },
  { label: 'Craftsmanship',  text: 'Every fragrance is blended by hand in our New York atelier, using traditional maceration alongside modern extraction.' },
  { label: 'Sustainability', text: 'All packaging is from recycled materials. We offset 100% of our carbon footprint through certified reforestation projects.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-[100dvh] bg-white">

      {/* Hero */}
      <div className="relative h-[70vh] overflow-hidden">
        <Image src={ABOUT_HERO} alt="NEXAWEB — the art of fine fragrance" fill priority
          className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0" style={{ background: 'rgba(28,20,18,0.50)' }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="font-inter text-[10px] tracking-[0.26em] uppercase text-[#D4A574] mb-4">Our Story</p>
          <h1 className="font-playfair text-[clamp(2.2rem,5vw,3.8rem)] font-normal text-white leading-[1.14]">
            The Art of Fine Fragrance
          </h1>
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-[760px] mx-auto px-6 py-20 text-center">
        <p className="font-inter text-[10px] tracking-[0.24em] uppercase text-[#D4A574] mb-5">Philosophy</p>
        <h2 className="font-playfair text-[clamp(1.6rem,3vw,2.4rem)] font-normal text-[#2C2C2C] leading-[1.22] mb-5">
          Crafted with Intention, Worn with Purpose
        </h2>
        <div className="w-12 h-[2px] bg-[#D4A574] mx-auto mb-6" />
        <p className="font-inter text-[13.5px] text-[#7A7A7A] leading-[1.82] mb-4">
          At NEXAWEB, we believe fragrance is more than a scent — it&apos;s an expression of who you are.
          Each bottle is thoughtfully crafted using rare ingredients and timeless techniques.
        </p>
        <p className="font-inter text-[13.5px] text-[#7A7A7A] leading-[1.82]">
          Founded in New York in 2018 by master perfumer Élise Moreau and entrepreneur Nathaniel Ashford,
          NEXAWEB was born from a shared obsession: to create fragrances worthy of the world&apos;s finest
          olfactory houses, with a distinctly modern, global perspective.
        </p>
      </div>

      {/* Values */}
      <div className="bg-[#F9F5F0] border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
            <div className="relative min-h-[55vh] overflow-hidden">
              <Image src={ABOUT_LIFE} alt="NEXAWEB atelier" fill
                className="object-cover object-center" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
            <div className="flex items-center bg-[#F9F5F0] px-10 lg:px-14 xl:px-16 py-16">
              <div className="max-w-[420px] space-y-9">
                <div>
                  <p className="font-inter text-[10px] tracking-[0.24em] uppercase text-[#D4A574] mb-3">Our Values</p>
                  <h2 className="font-playfair text-[clamp(1.5rem,2.8vw,2.2rem)] font-normal text-[#2C2C2C]">Built on Principles</h2>
                </div>
                {VALUES.map(({ label, text }) => (
                  <div key={label}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-6 h-[1.5px] bg-[#D4A574]" />
                      <p className="font-inter text-[9px] tracking-[0.24em] uppercase text-[#D4A574]">{label}</p>
                    </div>
                    <p className="font-inter text-[13px] text-[#7A7A7A] leading-[1.80]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
