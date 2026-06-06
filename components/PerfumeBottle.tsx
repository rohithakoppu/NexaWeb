import React from 'react'

export type BottleSlug =
  | 'rose-noir'
  | 'oud-supreme'
  | 'belle-eclat'
  | 'lumiere'
  | 'eternal-blanc'
  | 'velvet-noir'

type BottleTheme = {
  glassA: string   // left-edge highlight
  glassB: string   // main body left
  glassC: string   // main body right
  glassD: string   // right-edge shadow
  liquidT: string  // liquid gradient top
  liquidB: string  // liquid gradient bottom
  capA: string     // cap highlight
  capB: string     // cap mid
  capC: string     // cap shadow
}

const THEMES: Record<BottleSlug, BottleTheme> = {
  'rose-noir': {
    glassA: 'rgba(245,200,190,0.60)',
    glassB: 'rgba(220,150,138,0.55)',
    glassC: 'rgba(195,112,100,0.58)',
    glassD: 'rgba(160,75,65,0.65)',
    liquidT: 'rgba(195,100,88,0.42)',
    liquidB: 'rgba(145,52,46,0.58)',
    capA:    '#F2E2B0',
    capB:    '#D4A574',
    capC:    '#8B5E28',
  },
  'oud-supreme': {
    glassA: 'rgba(210,155,80,0.60)',
    glassB: 'rgba(185,120,50,0.58)',
    glassC: 'rgba(155,88,28,0.60)',
    glassD: 'rgba(112,55,12,0.68)',
    liquidT: 'rgba(175,108,38,0.44)',
    liquidB: 'rgba(120,62,10,0.60)',
    capA:    '#E0C060',
    capB:    '#B8892A',
    capC:    '#6B4810',
  },
  'belle-eclat': {
    glassA: 'rgba(242,228,192,0.58)',
    glassB: 'rgba(225,208,165,0.54)',
    glassC: 'rgba(205,182,132,0.55)',
    glassD: 'rgba(178,150,100,0.60)',
    liquidT: 'rgba(232,215,175,0.32)',
    liquidB: 'rgba(200,170,118,0.48)',
    capA:    '#F8F0D8',
    capB:    '#E0C87A',
    capC:    '#A88530',
  },
  'lumiere': {
    glassA: 'rgba(185,218,228,0.58)',
    glassB: 'rgba(155,195,215,0.54)',
    glassC: 'rgba(120,168,195,0.56)',
    glassD: 'rgba(88,138,172,0.62)',
    liquidT: 'rgba(165,205,222,0.32)',
    liquidB: 'rgba(108,162,192,0.48)',
    capA:    '#E8F0F5',
    capB:    '#A0BECE',
    capC:    '#507888',
  },
  'eternal-blanc': {
    glassA: 'rgba(245,242,235,0.60)',
    glassB: 'rgba(228,224,215,0.56)',
    glassC: 'rgba(208,204,195,0.58)',
    glassD: 'rgba(182,178,168,0.62)',
    liquidT: 'rgba(242,238,230,0.26)',
    liquidB: 'rgba(215,210,200,0.44)',
    capA:    '#FAFAF8',
    capB:    '#C8C4BC',
    capC:    '#908C84',
  },
  'velvet-noir': {
    glassA: 'rgba(148,62,108,0.62)',
    glassB: 'rgba(108,35,78,0.62)',
    glassC: 'rgba(72,18,52,0.66)',
    glassD: 'rgba(40,5,30,0.72)',
    liquidT: 'rgba(120,42,85,0.44)',
    liquidB: 'rgba(58,8,42,0.62)',
    capA:    '#A06080',
    capB:    '#6B3050',
    capC:    '#2E1022',
  },
}

type Props = {
  slug: BottleSlug
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZES = {
  xs: { w: 72,  h: 144 },
  sm: { w: 96,  h: 192 },
  md: { w: 124, h: 248 },
  lg: { w: 160, h: 320 },
  xl: { w: 210, h: 420 },
}

export default function PerfumeBottle({ slug, size = 'md', className = '' }: Props) {
  const t   = THEMES[slug] ?? THEMES['rose-noir']
  const uid = slug.replace(/-/g, '')
  const { w, h } = SIZES[size]

  return (
    <svg
      viewBox="0 0 220 440"
      width={w}
      height={h}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* ── Gradients ── */}
        <linearGradient id={`cap-${uid}`} x1="0%" y1="0%" x2="100%" y2="110%">
          <stop offset="0%"   stopColor={t.capA} />
          <stop offset="48%"  stopColor={t.capB} />
          <stop offset="100%" stopColor={t.capC} />
        </linearGradient>

        <linearGradient id={`capSheen-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.45)" />
          <stop offset="55%"  stopColor="rgba(255,255,255,0.10)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.00)" />
        </linearGradient>

        <linearGradient id={`glass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={t.glassA} />
          <stop offset="22%"  stopColor={t.glassB} />
          <stop offset="78%"  stopColor={t.glassC} />
          <stop offset="100%" stopColor={t.glassD} />
        </linearGradient>

        <linearGradient id={`glassV-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.14)" />
          <stop offset="45%"  stopColor="rgba(255,255,255,0.00)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.10)" />
        </linearGradient>

        <linearGradient id={`liq-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor={t.liquidT} />
          <stop offset="100%" stopColor={t.liquidB} />
        </linearGradient>

        <linearGradient id={`hleft-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.32)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.00)" />
        </linearGradient>

        <linearGradient id={`collar-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#F0D898" />
          <stop offset="50%"  stopColor="#C9A961" />
          <stop offset="100%" stopColor="#8B6828" />
        </linearGradient>

        <linearGradient id={`label-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.28)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.10)" />
        </linearGradient>

        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(44,44,44,0.22)" />
          <stop offset="100%" stopColor="rgba(44,44,44,0.00)" />
        </radialGradient>

        {/* Clip for liquid inside body */}
        <clipPath id={`bodyClip-${uid}`}>
          <rect x="26" y="168" width="168" height="232" rx="6" />
        </clipPath>
      </defs>

      {/* ── Surface shadow ── */}
      <ellipse cx="110" cy="430" rx="72" ry="9" fill={`url(#shadow-${uid})`} />

      {/* ══════════════════════════════
          CAP  (y 8 → 108)
          ══════════════════════════════ */}
      {/* Main cap body */}
      <rect x="42" y="8" width="136" height="100" rx="5" fill={`url(#cap-${uid})`} />
      {/* Left sheen stripe */}
      <rect x="46" y="11" width="32" height="92" rx="4" fill={`url(#capSheen-${uid})`} />
      {/* Right-facet shadow line */}
      <line x1="130" y1="11" x2="130" y2="104" stroke="rgba(0,0,0,0.10)" strokeWidth="1" />
      {/* Cap bottom highlight */}
      <rect x="42" y="103" width="136" height="4" rx="1" fill="rgba(255,255,255,0.20)" />

      {/* ══════════════════════════════
          GOLD COLLAR  (y 107 → 120)
          ══════════════════════════════ */}
      <rect x="52" y="107" width="116" height="14" rx="3" fill={`url(#collar-${uid})`} />
      <rect x="52" y="107" width="116" height="5"  rx="2" fill="rgba(255,255,255,0.28)" />

      {/* ══════════════════════════════
          NECK  (y 120 → 158)
          ══════════════════════════════ */}
      <rect x="76" y="120" width="68" height="42" rx="3" fill={`url(#glass-${uid})`} />
      <rect x="78" y="122" width="15" height="38" rx="2" fill="rgba(255,255,255,0.22)" />

      {/* ══════════════════════════════
          SHOULDER  (y 158 → 172)
          ══════════════════════════════ */}
      <path
        d="M76,158 L26,172 L194,172 L144,158 Z"
        fill={`url(#glass-${uid})`}
        opacity="0.92"
      />

      {/* ══════════════════════════════
          BODY  (y 168 → 400)
          ══════════════════════════════ */}
      {/* Base glass layer */}
      <rect x="26" y="168" width="168" height="232" rx="8" fill={`url(#glass-${uid})`} />
      {/* Vertical depth overlay */}
      <rect x="26" y="168" width="168" height="232" rx="8" fill={`url(#glassV-${uid})`} />
      {/* Liquid fill */}
      <rect
        x="30" y="172" width="160" height="224" rx="6"
        fill={`url(#liq-${uid})`}
        clipPath={`url(#bodyClip-${uid})`}
      />
      {/* Left highlight streak */}
      <rect x="29" y="172" width="24" height="224" rx="8" fill={`url(#hleft-${uid})`} />
      {/* Right edge dark */}
      <rect x="168" y="174" width="22" height="220" rx="5" fill="rgba(0,0,0,0.07)" />

      {/* ══════════════════════════════
          LABEL  (y 212 → 352)
          ══════════════════════════════ */}
      <rect
        x="36" y="212" width="148" height="140" rx="4"
        fill={`url(#label-${uid})`}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.6"
      />
      {/* Label top ornament line */}
      <line x1="58" y1="230" x2="162" y2="230" stroke="rgba(212,165,116,0.65)" strokeWidth="0.6" />

      {/* NEXAWEB brand text */}
      <text
        x="110" y="278"
        textAnchor="middle"
        fontSize="12.5"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="rgba(255,255,255,0.96)"
        fontWeight="600"
        letterSpacing="4"
      >
        NEXAWEB
      </text>

      {/* Hair-line divider */}
      <line x1="72" y1="286" x2="148" y2="286" stroke="rgba(255,255,255,0.25)" strokeWidth="0.4" />

      {/* EAU DE PARFUM */}
      <text
        x="110" y="305"
        textAnchor="middle"
        fontSize="7.2"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="rgba(255,255,255,0.78)"
        letterSpacing="2.2"
      >
        EAU DE PARFUM
      </text>

      {/* Label bottom ornament line */}
      <line x1="58" y1="322" x2="162" y2="322" stroke="rgba(212,165,116,0.65)" strokeWidth="0.6" />
      {/* Centre dot */}
      <circle cx="110" cy="322" r="2.2" fill="rgba(212,165,116,0.70)" />

      {/* ══════════════════════════════
          FOOT  (y 396 → 412)
          ══════════════════════════════ */}
      <rect x="22" y="396" width="176" height="16" rx="5" fill={`url(#glass-${uid})`} opacity="0.78" />
      <rect x="22" y="407" width="176" height="5"  rx="2" fill="rgba(0,0,0,0.07)" />
    </svg>
  )
}
