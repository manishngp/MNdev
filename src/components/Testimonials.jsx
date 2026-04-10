import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiStar, FiMessageSquare, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const REVIEWS = [
  {
    id: 1,
    name: 'Arjun Mehta',
    role: 'Final Year CSE Student, VIT Pune',
    avatar: 'AM',
    rating: 5,
    review:
      'Nexora IT delivered my final year project (an AI-based recommendation system) in just 5 days — well before my deadline. The documentation was thorough and the team helped me prepare for the viva too. Absolutely recommended for students!',
    tag: 'Academic Project',
    color: 'brand',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Owner, Spice Garden Restaurant',
    avatar: 'PS',
    rating: 5,
    review:
      'We needed a beautiful website for our restaurant with an online menu and reservation system. Nexora IT nailed the design, it looks amazing on mobile too. Our online inquiries increased by 3x within a month of launch!',
    tag: 'Business Website',
    color: 'coral',
  },
  {
    id: 3,
    name: 'Rahul Joshi',
    role: 'Operations Manager, QuickDeliver Logistics',
    avatar: 'RJ',
    rating: 5,
    review:
      'Our delivery tracking system had multiple bugs and was costing us clients. The Nexora team fixed everything within 48 hours and also added live GPS tracking we hadn\'t even asked for. Professional, fast, and affordable.',
    tag: 'Bug Fix & Software',
    color: 'brand',
  },
  {
    id: 4,
    name: 'Sneha Patel',
    role: 'Co-Founder, StyleVault Boutique',
    avatar: 'SP',
    rating: 5,
    review:
      'We needed a full inventory management system for our boutique in under 3 weeks. Nexora delivered a polished product with barcode scanning and stock alerts. The team was responsive on WhatsApp throughout. Couldn\'t be happier!',
    tag: 'Custom Software',
    color: 'coral',
  },
  {
    id: 5,
    name: 'Vikram Nair',
    role: 'MCA Student, Symbiosis Institute',
    avatar: 'VN',
    rating: 5,
    review:
      'I had a blockchain-based project idea but no idea how to implement it. The Nexora team explained everything, built it cleanly, and got me an A+ grade. The price was super reasonable for a student like me.',
    tag: 'Academic Project',
    color: 'brand',
  },
  {
    id: 6,
    name: 'Meera Iyer',
    role: 'Director, Iyer Consulting Group',
    avatar: 'MI',
    rating: 5,
    review:
      'Professional, punctual, and technically excellent. We\'ve worked with Nexora IT on three projects now — a company website, a client portal, and a billing system. Each time they\'ve exceeded expectations.',
    tag: 'Business Website',
    color: 'coral',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <FiStar
          key={i}
          size={14}
          className={i < rating ? 'star-filled fill-current' : 'text-gray-600'}
          fill={i < rating ? '#fbbf24' : 'none'}
        />
      ))}
    </div>
  )
}

export default function Testimonials({ dark }) {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return
    const t = setInterval(() => setCurrent((c) => (c + 1) % REVIEWS.length), 4000)
    return () => clearInterval(t)
  }, [autoplay])

  const prev = () => { setAutoplay(false); setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length) }
  const next = () => { setAutoplay(false); setCurrent((c) => (c + 1) % REVIEWS.length) }

  const review = REVIEWS[current]
  const isCoralCurrent = review.color === 'coral'

  return (
    <section id="testimonials" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">
              <FiMessageSquare size={14} />
              Client Love
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-5"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>What Our</span>
            <br />
            <span className="text-gradient">Clients Say</span>
          </motion.h2>
        </div>

        {/* Featured review */}
        <div className="relative max-w-3xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className={`glass-card p-10 border relative overflow-hidden
                ${isCoralCurrent ? 'border-coral-500/20' : 'border-brand-500/20'}`}
            >
              <div className={`absolute top-0 left-0 w-1.5 h-full rounded-l-2xl
                ${isCoralCurrent ? 'bg-coral-500' : 'bg-brand-500'}`}
              />

              {/* Quote mark */}
              <div className={`text-8xl font-serif leading-none absolute top-4 right-8 opacity-10
                ${isCoralCurrent ? 'text-coral-500' : 'text-brand-500'}`}
              >
                "
              </div>

              <div className="relative z-10">
                {/* Tag + stars */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-xs font-mono px-3 py-1 rounded-full
                    ${isCoralCurrent
                      ? 'text-coral-400 bg-coral-500/10 border border-coral-500/20'
                      : 'text-brand-400 bg-brand-500/10 border border-brand-500/20'
                    }`}
                  >
                    {review.tag}
                  </span>
                  <StarRating rating={review.rating} />
                </div>

                <p className={`text-lg leading-relaxed mb-8 italic ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                  "{review.review}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm
                    ${isCoralCurrent ? 'bg-coral-500 text-white' : 'bg-brand-500 text-dark-900'}`}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div className={`font-display font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
                      {review.name}
                    </div>
                    <div className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                      {review.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              data-hover
              className={`p-3 rounded-xl glass border border-white/10 transition-all hover:-translate-x-1
                ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoplay(false); setCurrent(i) }}
                  data-hover
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2 bg-brand-500'
                      : `w-2 h-2 ${dark ? 'bg-white/20 hover:bg-white/40' : 'bg-gray-300 hover:bg-gray-400'}`
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              data-hover
              className={`p-3 rounded-xl glass border border-white/10 transition-all hover:translate-x-1
                ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* All reviews grid (smaller) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVIEWS.map((r, i) => (
            <motion.button
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              onClick={() => { setAutoplay(false); setCurrent(i) }}
              data-hover
              className={`glass-card p-5 text-left border transition-all duration-300
                ${i === current
                  ? r.color === 'brand' ? 'border-brand-500/50' : 'border-coral-500/50'
                  : 'border-transparent hover:border-white/10'
                }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs
                  ${r.color === 'brand' ? 'bg-brand-500/20 text-brand-400' : 'bg-coral-500/20 text-coral-400'}`}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className={`text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{r.name}</div>
                  <StarRating rating={r.rating} />
                </div>
              </div>
              <p className={`text-xs leading-relaxed line-clamp-2 ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                {r.review}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
