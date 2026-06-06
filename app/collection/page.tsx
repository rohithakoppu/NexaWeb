'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FunnelSimple, X } from '@phosphor-icons/react'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/data'

const FAMILIES = ['All', 'Floral', 'Oriental', 'Fresh', 'Woody']
const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Best Rated' },
]

export default function CollectionPage() {
  const [activeFamily, setActiveFamily] = useState('All')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let result = [...products]
    if (activeFamily !== 'All') {
      result = result.filter((p) => p.fragranceFamily === activeFamily)
    }
    if (sort === 'price-asc')  result.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sort === 'rating')     result.sort((a, b) => b.rating - a.rating)
    return result
  }, [activeFamily, sort])

  return (
    <div className="min-h-[100dvh] bg-cream pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Page Header */}
        <div className="mb-14 text-center">
          <p className="section-label mb-4">Explore</p>
          <h1 className="font-playfair text-5xl lg:text-6xl font-normal text-charcoal">
            Our Collection
          </h1>
          <p className="font-cormorant text-lg text-muted italic mt-3">
            {products.length} signature fragrances
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-10 border-t border-b border-border-light py-5">

          {/* Family filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <FunnelSimple size={14} className="text-muted shrink-0" weight="light" />
            {FAMILIES.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFamily(f)}
                className={`font-inter text-[10px] tracking-widest uppercase px-4 py-2 transition-all duration-200 ${
                  activeFamily === f
                    ? 'bg-charcoal text-cream'
                    : 'bg-transparent text-muted hover:text-charcoal border border-border-light hover:border-charcoal'
                }`}
              >
                {f}
              </button>
            ))}
            {activeFamily !== 'All' && (
              <button
                onClick={() => setActiveFamily('All')}
                className="flex items-center gap-1 font-inter text-[10px] tracking-widest uppercase text-rose-gold hover:text-rose-dark transition-colors"
              >
                <X size={12} weight="bold" /> Clear
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="font-inter text-[10px] tracking-widest uppercase bg-transparent border border-border-light px-4 py-2 text-muted outline-none cursor-pointer hover:border-charcoal transition-colors"
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFamily}-${sort}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="font-playfair text-2xl text-charcoal mb-3">No fragrances found</p>
            <p className="font-inter text-sm text-muted">Try adjusting your filters</p>
          </div>
        )}

      </div>
    </div>
  )
}
