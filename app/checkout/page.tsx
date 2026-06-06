'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle, Lock } from '@phosphor-icons/react'
import toast from 'react-hot-toast'
import { useCartStore } from '@/lib/store'

type Step = 'shipping' | 'payment' | 'review'

const STEPS: { key: Step; label: string }[] = [
  { key: 'shipping', label: 'Shipping' },
  { key: 'payment', label: 'Payment' },
  { key: 'review', label: 'Review' },
]

const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standard Shipping', eta: '5–7 business days', price: 15 },
  { id: 'express',  label: 'Express Shipping',  eta: '2–3 business days', price: 25 },
  { id: 'premium',  label: 'Premium Overnight',  eta: 'Next business day',  price: 50 },
]

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>('shipping')
  const [completed, setCompleted] = useState(false)

  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', postal: '', country: 'US',
  })
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [payment, setPayment] = useState({
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  })

  const sub = subtotal()
  const shippingCost = SHIPPING_METHODS.find((m) => m.id === shippingMethod)?.price ?? 15
  const total = sub + shippingCost

  const stepIndex = STEPS.findIndex((s) => s.key === step)

  const handlePlaceOrder = () => {
    clearCart()
    setCompleted(true)
    toast.success('Order placed successfully!')
  }

  if (completed) {
    return (
      <div className="min-h-[100dvh] bg-cream pt-28 pb-20 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md"
        >
          <CheckCircle size={56} weight="thin" className="text-rose-gold mx-auto mb-6" />
          <h1 className="font-playfair text-4xl font-normal text-charcoal mb-4">
            Thank You
          </h1>
          <p className="font-cormorant text-xl italic text-taupe mb-3">
            Your order has been placed
          </p>
          <p className="font-inter text-sm text-muted leading-relaxed mb-2">
            Order confirmation and tracking details have been sent to{' '}
            <span className="text-charcoal">{shipping.email || 'your email'}</span>.
          </p>
          <p className="font-inter text-sm text-muted leading-relaxed mb-8">
            Estimated delivery: 5–7 business days.
          </p>
          <Link href="/collection" className="btn-primary inline-flex group">
            Continue Shopping
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] bg-cream pt-28 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-10">
          <Link
            href="/cart"
            className="flex items-center gap-2 font-inter text-[10px] tracking-widest uppercase text-muted hover:text-charcoal transition-colors mb-5"
          >
            <ArrowLeft size={12} weight="light" /> Back to Cart
          </Link>
          <h1 className="font-playfair text-4xl font-normal text-charcoal">Checkout</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-12 max-w-xs">
          {STEPS.map(({ key, label }, i) => (
            <div key={key} className="flex items-center gap-0">
              <div
                className={`flex items-center justify-center w-8 h-8 text-[11px] font-inter font-medium transition-all duration-300 ${
                  i <= stepIndex
                    ? 'bg-charcoal text-cream'
                    : 'bg-beige text-muted'
                }`}
              >
                {i < stepIndex ? <CheckCircle size={14} weight="fill" /> : i + 1}
              </div>
              <span
                className={`font-inter text-[9px] tracking-widest uppercase ml-2 mr-4 transition-colors ${
                  i === stepIndex ? 'text-charcoal' : 'text-muted'
                }`}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-8 h-px mr-4 transition-colors ${
                    i < stepIndex ? 'bg-charcoal' : 'bg-border-light'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 lg:gap-16">

          {/* ── Form Area ── */}
          <div>
            <AnimatePresence mode="wait">

              {/* SHIPPING STEP */}
              {step === 'shipping' && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="font-playfair text-2xl font-normal text-charcoal mb-7">
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'firstName', label: 'First Name', span: 1 },
                      { key: 'lastName',  label: 'Last Name',  span: 1 },
                      { key: 'email',     label: 'Email',      span: 2, type: 'email' },
                      { key: 'phone',     label: 'Phone',      span: 2, type: 'tel' },
                      { key: 'address',   label: 'Street Address', span: 2 },
                      { key: 'city',      label: 'City',       span: 1 },
                      { key: 'state',     label: 'State',      span: 1 },
                      { key: 'postal',    label: 'Postal Code', span: 1 },
                    ].map(({ key, label, span, type }) => (
                      <div key={key} className={span === 2 ? 'sm:col-span-2' : ''}>
                        <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">
                          {label}
                        </label>
                        <input
                          type={type ?? 'text'}
                          value={shipping[key as keyof typeof shipping]}
                          onChange={(e) => setShipping((s) => ({ ...s, [key]: e.target.value }))}
                          className="input-luxury"
                          placeholder={label}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Shipping method */}
                  <h2 className="font-playfair text-2xl font-normal text-charcoal mt-10 mb-5">
                    Shipping Method
                  </h2>
                  <div className="space-y-3">
                    {SHIPPING_METHODS.map((m) => (
                      <label
                        key={m.id}
                        className={`flex items-center justify-between p-4 cursor-pointer transition-all duration-200 ${
                          shippingMethod === m.id
                            ? 'bg-charcoal text-cream'
                            : 'bg-beige text-charcoal hover:bg-cream-dark'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={m.id}
                            checked={shippingMethod === m.id}
                            onChange={() => setShippingMethod(m.id)}
                            className="accent-rose-gold"
                          />
                          <div>
                            <p className="font-inter text-sm font-medium">{m.label}</p>
                            <p className={`font-inter text-xs ${shippingMethod === m.id ? 'text-cream/60' : 'text-muted'}`}>
                              {m.eta}
                            </p>
                          </div>
                        </div>
                        <span className={`font-playfair text-base font-semibold ${shippingMethod === m.id ? 'text-rose-gold' : 'text-charcoal'}`}>
                          ${m.price}
                        </span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => setStep('payment')}
                    className="btn-primary mt-8 group"
                  >
                    Continue to Payment
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </motion.div>
              )}

              {/* PAYMENT STEP */}
              {step === 'payment' && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="font-playfair text-2xl font-normal text-charcoal mb-7">
                    Payment Details
                  </h2>

                  <div className="flex items-center gap-2 mb-6">
                    <Lock size={14} weight="light" className="text-muted" />
                    <span className="font-inter text-xs text-muted">All transactions are secure and encrypted</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">Name on Card</label>
                      <input
                        value={payment.cardName}
                        onChange={(e) => setPayment((p) => ({ ...p, cardName: e.target.value }))}
                        className="input-luxury"
                        placeholder="Cardholder Name"
                      />
                    </div>
                    <div>
                      <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">Card Number</label>
                      <input
                        value={payment.cardNumber}
                        onChange={(e) => setPayment((p) => ({ ...p, cardNumber: e.target.value }))}
                        className="input-luxury"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">Expiry</label>
                        <input
                          value={payment.expiry}
                          onChange={(e) => setPayment((p) => ({ ...p, expiry: e.target.value }))}
                          className="input-luxury"
                          placeholder="MM / YY"
                          maxLength={7}
                        />
                      </div>
                      <div>
                        <label className="block font-inter text-[10px] tracking-widest uppercase text-charcoal mb-2">CVV</label>
                        <input
                          value={payment.cvv}
                          onChange={(e) => setPayment((p) => ({ ...p, cvv: e.target.value }))}
                          className="input-luxury"
                          placeholder="CVV"
                          maxLength={4}
                          type="password"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-8">
                    <button
                      onClick={() => setStep('shipping')}
                      className="btn-outline group"
                    >
                      <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                      Back
                    </button>
                    <button
                      onClick={() => setStep('review')}
                      className="btn-primary group"
                    >
                      Review Order
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* REVIEW STEP */}
              {step === 'review' && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="font-playfair text-2xl font-normal text-charcoal mb-7">
                    Review Your Order
                  </h2>

                  {/* Items */}
                  <div className="bg-beige p-6 mb-6">
                    <p className="font-inter text-[10px] tracking-widest uppercase text-muted mb-4">Items</p>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={`${item.id}-${item.volume}`} className="flex justify-between">
                          <span className="font-inter text-sm text-charcoal">
                            {item.name} <span className="text-muted">· {item.volume} × {item.quantity}</span>
                          </span>
                          <span className="font-inter text-sm font-medium text-charcoal">
                            ${(item.price * item.quantity).toFixed(0)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping details */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-beige p-5">
                      <p className="font-inter text-[9px] tracking-widest uppercase text-muted mb-2">Ship to</p>
                      <p className="font-inter text-sm text-charcoal">
                        {shipping.firstName} {shipping.lastName}<br />
                        {shipping.address}<br />
                        {shipping.city}, {shipping.state} {shipping.postal}
                      </p>
                    </div>
                    <div className="bg-beige p-5">
                      <p className="font-inter text-[9px] tracking-widest uppercase text-muted mb-2">Method</p>
                      <p className="font-inter text-sm text-charcoal">
                        {SHIPPING_METHODS.find((m) => m.id === shippingMethod)?.label}
                      </p>
                      <p className="font-inter text-xs text-muted mt-1">
                        {SHIPPING_METHODS.find((m) => m.id === shippingMethod)?.eta}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-8">
                    <button
                      onClick={() => setStep('payment')}
                      className="btn-outline group"
                    >
                      <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="btn-gold group"
                    >
                      Place Order · ${total.toFixed(0)}
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* ── Order Summary Sidebar ── */}
          <div>
            <div className="bg-beige p-6 sticky top-28">
              <p className="font-inter text-[10px] tracking-widest uppercase text-muted mb-5">
                Order Summary
              </p>
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={`${item.id}-${item.volume}`} className="flex justify-between items-center gap-3">
                    <div className="min-w-0">
                      <p className="font-inter text-xs font-medium text-charcoal truncate">{item.name}</p>
                      <p className="font-inter text-[10px] text-muted">{item.volume} · Qty {item.quantity}</p>
                    </div>
                    <span className="font-inter text-xs text-charcoal shrink-0">
                      ${(item.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border-light pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="font-inter text-sm text-muted">Subtotal</span>
                  <span className="font-inter text-sm text-charcoal">${sub.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-inter text-sm text-muted">Shipping</span>
                  <span className="font-inter text-sm text-charcoal">${shippingCost}</span>
                </div>
                <div className="border-t border-border-light pt-3 flex justify-between">
                  <span className="font-inter text-sm font-semibold text-charcoal">Total</span>
                  <span className="font-playfair text-lg font-semibold text-charcoal">${total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
