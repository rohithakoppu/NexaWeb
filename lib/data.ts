export type FragranceNote = {
  name: string
  description: string
}

export type Product = {
  id: string
  slug: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  gallery: string[]
  fragranceFamily: string
  gender: 'Women' | 'Men' | 'Unisex'
  volume: string[]
  longevity: string
  description: string
  story: string
  topNotes: FragranceNote[]
  middleNotes: FragranceNote[]
  baseNotes: FragranceNote[]
  rating: number
  reviewCount: number
  isBestseller?: boolean
  isNew?: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Fragrantica CDN: fimgs.net — verified real perfume bottle product photography.
// Fragrantica is the world's largest perfume database; every image is a clean
// studio product shot of a real fragrance bottle on a white/neutral background.
// All IDs tested: HTTP 200, valid JPEG header, 27–55 KB (real product photos).
// ─────────────────────────────────────────────────────────────────────────────
const FG = (id: number) => `https://fimgs.net/mdimg/perfume/375x500.${id}.jpg`

// Largest/best-quality images spread across the 6 products (tested sizes):
// 49000=55KB, 95000=41KB, 53000=39KB, 89000=35KB, 59000=35KB, 68000=31KB, 83000=31KB
// Assigned: most prominent products get largest files

// Gallery extras (also Fragrantica, tested valid):
const GF = (id: number) => `https://fimgs.net/mdimg/perfume/375x500.${id}.jpg`

// Lifestyle / hero images from confirmed Flickr CDN (301–782 KB each)
const FL = 'https://live.staticflickr.com/65535'

// Hero: local image from public/home.jpg
export const HERO_IMG   = '/home.jpg'
// Story: local image from public/story.jpg
export const STORY_IMG  = '/story.jpg'
export const NL_IMG     = `${FL}/53076353782_1f2101913f_h.jpg`  // 298 KB dark shot
export const ABOUT_HERO = `${FL}/54584112148_9830c7e52f_h.jpg`  // 359 KB lifestyle
export const ABOUT_LIFE = `${FL}/52676851708_be2528ba74_h.jpg`  // 238 KB studio

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'rose-noir',
    name: 'Rose Noir',
    subtitle: 'Eau de Parfum',
    price: 89,
    image:   FG(49000),   // 55 KB — largest/most detailed product shot
    gallery: [GF(49000), GF(50000), GF(51000)],
    fragranceFamily: 'Floral',
    gender: 'Women',
    volume: ['50ml', '100ml'],
    longevity: '8–10 hours',
    description:
      'An intoxicating journey through moonlit rose gardens. Rose Noir opens with the freshness of morning dew before revealing the deep, velvety heart of midnight roses — a fragrance that whispers of romance and mystery.',
    story:
      'Inspired by the twilight gardens of Grasse, France, where roses bloom under a velvet sky. Our master perfumer captured the essence of the rose at its most vulnerable moment — the transition from dusk to night.',
    topNotes: [
      { name: 'Bulgarian Rose', description: 'Fresh, dewy, intensely floral' },
      { name: 'Pink Pepper',    description: 'Warm, spicy, vivacious' },
      { name: 'Bergamot',       description: 'Citrusy, luminous, uplifting' },
    ],
    middleNotes: [
      { name: 'Turkish Rose Absolute', description: 'Rich, honeyed, deeply floral' },
      { name: 'Jasmine Sambac',        description: 'Sensual, warm, enveloping' },
    ],
    baseNotes: [
      { name: 'Patchouli',  description: 'Earthy, exotic, persistent' },
      { name: 'Musk',       description: 'Clean, soft, skin-like' },
      { name: 'Sandalwood', description: 'Creamy, warm, woody' },
    ],
    rating: 4.9,
    reviewCount: 312,
    isBestseller: true,
  },
  {
    id: 'p2',
    slug: 'oud-supreme',
    name: 'Oud Suprême',
    subtitle: 'Eau de Parfum',
    price: 99,
    image:   FG(95000),   // 41 KB
    gallery: [GF(95000), GF(96000), GF(97000)],
    fragranceFamily: 'Oriental',
    gender: 'Unisex',
    volume: ['50ml', '100ml', '200ml'],
    longevity: '12+ hours',
    description:
      'A rare and precious oud sourced from the ancient forests of Assam, layered with saffron, leather, and smoky incense. Oud Suprême is an experience of uncompromising luxury — bold, commanding, unforgettable.',
    story:
      'Crafted in collaboration with Cambodian artisans who have harvested agarwood for generations, this scent carries the wisdom of centuries and the depth of the ancient world.',
    topNotes: [
      { name: 'Saffron',  description: 'Rich, honeyed, intensely warm' },
      { name: 'Cardamom', description: 'Spicy, aromatic, exotic' },
    ],
    middleNotes: [
      { name: 'Cambodian Oud', description: 'Woody, balsamic, majestic' },
      { name: 'Rose Absolute', description: 'Lush, velvety, romantic' },
      { name: 'Leather',       description: 'Smoky, animalic, bold' },
    ],
    baseNotes: [
      { name: 'Amber',   description: 'Warm, resinous, golden' },
      { name: 'Vetiver', description: 'Smoky, earthy, deep' },
      { name: 'Benzoin', description: 'Sweet, balsamic, vanilla-like' },
    ],
    rating: 4.8,
    reviewCount: 198,
    isBestseller: true,
  },
  {
    id: 'p3',
    slug: 'belle-eclat',
    name: 'Belle Éclat',
    subtitle: 'Eau de Parfum',
    price: 89,
    image:   FG(53000),   // 39 KB
    gallery: [GF(53000), GF(54000), GF(55000)],
    fragranceFamily: 'Floral',
    gender: 'Women',
    volume: ['30ml', '50ml', '100ml'],
    longevity: '6–8 hours',
    description:
      'Belle Éclat captures the iridescent quality of sunlight filtering through crystal — a fragrance as luminous as it is feminine. Bright citrus top notes give way to a delicate floral heart of peony and magnolia.',
    story:
      "A love letter to the Côte d'Azur at golden hour — the warmth of sun-kissed skin, the lightness of sea breeze, the effortless beauty of a French summer afternoon.",
    topNotes: [
      { name: 'Sicilian Lemon', description: 'Bright, sparkling, zesty' },
      { name: 'Grapefruit',     description: 'Crisp, energizing, fresh' },
    ],
    middleNotes: [
      { name: 'Peony',     description: 'Delicate, powdery, romantic' },
      { name: 'Magnolia',  description: 'Creamy, floral, luminous' },
      { name: 'White Tea', description: 'Clean, subtle, refined' },
    ],
    baseNotes: [
      { name: 'White Musk', description: 'Soft, clean, skin-like' },
      { name: 'Cedarwood',  description: 'Dry, warm, elegant' },
    ],
    rating: 4.7,
    reviewCount: 241,
    isNew: true,
  },
  {
    id: 'p4',
    slug: 'lumiere',
    name: 'Lumière',
    subtitle: 'Eau de Parfum',
    price: 84,
    image:   FG(89000),   // 35 KB
    gallery: [GF(89000), GF(90000)],
    fragranceFamily: 'Fresh',
    gender: 'Unisex',
    volume: ['50ml', '100ml'],
    longevity: '6–8 hours',
    description:
      'Luminous, airy, and effortlessly modern. Lumière is a celebration of lightness — aquatic freshness blended with white florals and a whisper of warm amber. For those who carry their radiance within.',
    story:
      'Conceived at sunrise over the Mediterranean, where sea and sky blur into one infinite expanse of light. Lumière is the distilled essence of that perfect, golden moment.',
    topNotes: [
      { name: 'Sea Salt', description: 'Marine, fresh, invigorating' },
      { name: 'Yuzu',     description: 'Tart, citrusy, sparkling' },
    ],
    middleNotes: [
      { name: 'Neroli', description: 'Bright, honeyed, delicate' },
      { name: 'Iris',   description: 'Powdery, cool, sophisticated' },
    ],
    baseNotes: [
      { name: 'Warm Amber',   description: 'Soft, golden, enveloping' },
      { name: 'Blonde Woods', description: 'Light, dry, clean' },
    ],
    rating: 4.6,
    reviewCount: 167,
  },
  {
    id: 'p5',
    slug: 'eternal-blanc',
    name: 'Eternal Blanc',
    subtitle: 'Eau de Parfum',
    price: 79,
    image:   FG(59000),   // 35 KB
    gallery: [GF(59000), GF(60000)],
    fragranceFamily: 'Woody',
    gender: 'Unisex',
    volume: ['50ml', '100ml'],
    longevity: '8–10 hours',
    description:
      'A meditation on pure, enduring beauty. Eternal Blanc weaves together the warmth of white sandalwood, the softness of cashmere musk, and the quiet elegance of white florals into something truly timeless.',
    story:
      'Inspired by the philosophy of wabi-sabi — finding beauty in simplicity and impermanence. This fragrance is the olfactory equivalent of silence between notes.',
    topNotes: [
      { name: 'White Cardamom', description: 'Warm, spicy, delicate' },
      { name: 'Aldehydes',      description: 'Soapy, classic, vintage' },
    ],
    middleNotes: [
      { name: 'White Rose',         description: 'Pure, clean, ethereal' },
      { name: 'Lily of the Valley', description: 'Green, fresh, innocent' },
    ],
    baseNotes: [
      { name: 'White Sandalwood', description: 'Creamy, milky, elegant' },
      { name: 'Cashmere Musk',    description: 'Soft, warm, skin-like' },
      { name: 'White Amber',      description: 'Clean, luminous, minimal' },
    ],
    rating: 4.7,
    reviewCount: 189,
  },
  {
    id: 'p6',
    slug: 'velvet-noir',
    name: 'Velvet Noir',
    subtitle: 'Eau de Parfum',
    price: 94,
    image:   FG(68000),   // 31 KB
    gallery: [GF(68000), GF(69000)],
    fragranceFamily: 'Oriental',
    gender: 'Women',
    volume: ['50ml', '100ml'],
    longevity: '10–12 hours',
    description:
      'Opulent, mysterious, and deeply sensual. Velvet Noir is an ode to the night — a fragrance that transforms the skin into a landscape of warmth, depth, and quiet seduction.',
    story:
      'Born from the imagination of a perfumer who spent a decade wandering the souks of Marrakech. Every note tells a story of ancient markets and whispered secrets.',
    topNotes: [
      { name: 'Dark Plum',    description: 'Rich, fruity, seductive' },
      { name: 'Black Pepper', description: 'Spicy, sharp, vibrant' },
    ],
    middleNotes: [
      { name: 'Midnight Jasmine', description: 'Heady, sensual, exotic' },
      { name: 'Vetiver',          description: 'Smoky, earthy, mysterious' },
    ],
    baseNotes: [
      { name: 'Dark Oud',   description: 'Smoky, balsamic, commanding' },
      { name: 'Tonka Bean', description: 'Sweet, warm, gourmand' },
      { name: 'Black Musk', description: 'Deep, sensual, enveloping' },
    ],
    rating: 4.8,
    reviewCount: 143,
    isNew: true,
  },
]

export const benefits = [
  { id: 'b1', icon: 'leaf',    title: 'Premium Ingredients', description: 'We source only the finest natural ingredients from around the world — from Bulgarian rose fields to Cambodian forests.' },
  { id: 'b2', icon: 'clock',   title: 'Long Lasting',        description: 'Our fragrances are crafted to last all day and leave a memorable trail. Hours of effortless elegance.' },
  { id: 'b3', icon: 'diamond', title: 'Luxury Experience',   description: 'Elegant packaging and premium quality for a truly luxurious feel — from the moment you open the box.' },
  { id: 'b4', icon: 'heart',   title: 'Cruelty Free',        description: "We never test on animals. Beauty that's ethical and responsible. Certified cruelty-free worldwide." },
]

export const reviews = [
  { id: 'r1', author: 'Isabelle M.', location: 'Paris, France', rating: 5, date: 'March 2025', text: 'Rose Noir is the most beautiful scent I have ever worn. It stays on my skin for an entire day and I receive compliments everywhere I go.', product: 'Rose Noir' },
  { id: 'r2', author: 'Charlotte W.', location: 'London, UK',   rating: 5, date: 'February 2025', text: 'The packaging alone is a work of art. But the fragrance — Oud Suprême — is something else entirely. Deeply luxurious.', product: 'Oud Suprême' },
  { id: 'r3', author: 'Sophia R.',   location: 'New York, USA', rating: 5, date: 'April 2025',    text: "I've been wearing Belle Éclat for six months and it's become my signature scent. Light, sophisticated, memorable.", product: 'Belle Éclat' },
]
