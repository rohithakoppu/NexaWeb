import Image from 'next/image'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Ingredients — NEXAWEB PERFUME' }

// Fragrantica CDN — verified real perfume photography, 375×500 portrait format
const FG = (id: number) => `https://fimgs.net/mdimg/perfume/375x500.${id}.jpg`

const INGREDIENTS = [
  {
    name:        'Bulgarian Rose Absolute',
    origin:      'Kazanlak Valley, Bulgaria',
    family:      'Floral',
    description: 'Harvested by hand at dawn during the brief two-week bloom season, Bulgarian rose absolute is considered the gold standard of floral ingredients. A single kilogram requires over four tonnes of fresh petals.',
    image:       FG(75000),  // 26 KB
  },
  {
    name:        'Cambodian Oud',
    origin:      'Mondulkiri Province, Cambodia',
    family:      'Woody',
    description: 'Agarwood formed when the Aquilaria tree responds to infection, creating a resinous heartwood of extraordinary depth and complexity. Our supply comes from sustainably managed forests.',
    image:       FG(83000),  // 31 KB
  },
  {
    name:        'Indian Sandalwood',
    origin:      'Karnataka, India',
    family:      'Woody',
    description: 'Mysore sandalwood is prized for its creamy, milky warmth and extraordinary persistence. We source exclusively from certified sustainable plantations that replant one tree for every one harvested.',
    image:       FG(86000),  // 29 KB
  },
  {
    name:        'Tunisian Neroli',
    origin:      'Nabeul Region, Tunisia',
    family:      'Fresh Floral',
    description: 'Distilled from the blossom of the bitter orange tree, neroli from Tunisia is uniquely honeyed and luminous. The flowers are picked exclusively by artisans in the early morning hours.',
    image:       FG(70000),  // 26 KB
  },
]

export default function IngredientsPage() {
  return (
    <div className="min-h-[100dvh] bg-white pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        <div className="text-center mb-16">
          <p className="font-inter text-[10px] tracking-[0.24em] uppercase text-[#D4A574] mb-4">Sourcing</p>
          <h1 className="font-playfair text-[clamp(2rem,4.5vw,3.4rem)] font-normal text-[#2C2C2C]">Our Ingredients</h1>
          <p className="font-cormorant text-[1.15rem] italic text-[#7A7A7A] mt-3 max-w-lg mx-auto">
            Every fragrance begins with the finest raw materials on earth — sourced responsibly from their place of origin.
          </p>
        </div>

        <div className="space-y-0">
          {INGREDIENTS.map(({ name, origin, family, description, image }, i) => (
            <div key={name} className={`grid grid-cols-1 lg:grid-cols-2 items-stretch border-b border-gray-100 ${i%2===1?'lg:grid-flow-dense':''}`}>
              <div className={`relative min-h-[55vh] overflow-hidden bg-[#F8F5F0] ${i%2===1?'lg:col-start-2':''}`}>
                <Image src={image} alt={name} fill
                  className="object-contain p-12 hover:scale-[1.04] transition-transform duration-700"
                  sizes="(max-width:1024px) 100vw, 50vw" />
              </div>
              <div className={`flex items-center bg-white ${i%2===1?'lg:col-start-1 lg:row-start-1':''}`}>
                <div className="px-10 lg:px-14 xl:px-16 py-16 max-w-[460px]">
                  <p className="font-inter text-[10px] tracking-[0.24em] uppercase text-[#D4A574] mb-3">{family}</p>
                  <h2 className="font-playfair text-[clamp(1.5rem,2.8vw,2.2rem)] font-normal text-[#2C2C2C] leading-[1.22] mb-2">{name}</h2>
                  <p className="font-inter text-[10px] tracking-[0.18em] uppercase text-[#8B7D6B] mb-5">Origin: {origin}</p>
                  <div className="w-10 h-[1.5px] bg-[#D4A574] mb-5" />
                  <p className="font-inter text-[13px] text-[#7A7A7A] leading-[1.80]">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
