import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiArrowRight, FiPlay } from 'react-icons/fi'

const TYPING_WORDS = ['Build.', 'Innovate.', 'Scale.']

// Floating particle dots
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 5,
  color: i % 3 === 0 ? '#00C9A7' : i % 3 === 1 ? '#FF4D6D' : '#00e5c0',
}))

const STATS = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '150+', label: 'Happy Clients' },
  { value: '99%',  label: 'Client Satisfaction' },
  { value: '24/7', label: 'Support Available' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

function TypingText() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = TYPING_WORDS[wordIdx]
    let timeout

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 110)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 60)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setWordIdx((wordIdx + 1) % TYPING_WORDS.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, wordIdx])

  return (
    <span className="text-gradient">
      {displayed}
      <span className="typing-cursor" />
    </span>
  )
}

export default function Hero({ dark }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full opacity-30"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              '--duration': `${p.duration}s`,
              '--delay': `-${p.delay}s`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Large blurred circles */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-coral-500/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Rotating geometric ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[700px] h-[700px] rounded-full border border-brand-500/8"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.03]"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[1100px] h-[1100px] rounded-full border border-brand-500/5"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Badge */}
          <motion.div variants={item} className="flex justify-center mb-8">
            <span className="section-label">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight mb-4"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>We </span>
            <TypingText />
          </motion.h1>

          <motion.h2
            variants={item}
            className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-none tracking-tight mb-8"
          >
            <span className={`${dark ? 'text-white' : 'text-gray-900'}`}>Your</span>
            <span className="text-gradient-warm"> Vision</span>
            <span className={dark ? ' text-white' : ' text-gray-900'}>, Engineered.</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className={`text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-12 ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            From academic projects and business websites to custom software systems —
            we turn ideas into powerful digital solutions,
            <span className="text-brand-400 font-medium"> fast and affordable.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
          >
            <Link to="contact" smooth duration={700} offset={-80}>
              <button className="btn-primary text-base" data-hover>
                Get Started <FiArrowRight className="ml-1" />
              </button>
            </Link>
            <Link to="portfolio" smooth duration={700} offset={-80}>
              <button className="btn-outline text-base" data-hover>
                <FiPlay size={16} /> View Our Work
              </button>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="glass-card p-5 rounded-2xl text-center group hover:border-brand-500/30 hover:shadow-glow-teal transition-all duration-300"
                data-hover
              >
                <div className="text-2xl sm:text-3xl font-display font-black text-gradient mb-1">
                  {value}
                </div>
                <div className={`text-xs font-medium tracking-wide ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-gray-600 tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-0.5 h-8 bg-gradient-to-b from-brand-500/60 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}
