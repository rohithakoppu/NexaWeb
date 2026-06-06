'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Phone, EnvelopeSimple } from '@phosphor-icons/react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Message sent. We\'ll be in touch within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-[100dvh] bg-cream pt-28 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        <div className="mb-14">
          <p className="section-label mb-4">Get in Touch</p>
          <h1 className="font-playfair text-5xl font-normal text-charcoal">Contact Us</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { key: 'name', label: 'Full Name', type: 'text' },
                { key: 'email', label: 'Email', type: 'email' },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">{label}</label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="input-luxury"
                    placeholder={label}
                    required
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                className="input-luxury"
                placeholder="How can we help?"
              />
            </div>
            <div>
              <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">Message</label>
              <textarea
                rows={6}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="input-luxury resize-none"
                placeholder="Your message..."
                required
              />
            </div>
            <button type="submit" className="btn-primary group">
              Send Message
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.form>

          {/* Info */}
          <div className="space-y-10">
            {[
              { icon: MapPin, title: 'Visit Us', lines: ['123 Fragrance Lane', 'New York, NY 10001', 'United States'] },
              { icon: Phone, title: 'Call Us', lines: ['+1 (234) 567-8900', 'Mon–Fri, 9am–6pm EST'] },
              { icon: EnvelopeSimple, title: 'Email Us', lines: ['hello@nexaweb.com', 'support@nexaweb.com'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-5">
                <div className="w-10 h-10 flex items-center justify-center border border-border-light shrink-0">
                  <Icon size={18} weight="light" className="text-taupe" />
                </div>
                <div>
                  <p className="font-inter text-[10px] tracking-widest uppercase text-rose-gold mb-2">{title}</p>
                  {lines.map((l) => (
                    <p key={l} className="font-inter text-sm text-muted leading-relaxed">{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
