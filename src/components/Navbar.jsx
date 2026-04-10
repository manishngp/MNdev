import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi'
import { FiSun, FiMoon } from 'react-icons/fi'

const NAV_LINKS = [
  { label: 'Services',     to: 'services'     },
  { label: 'Portfolio',    to: 'portfolio'    },
  { label: 'Why Us',       to: 'why-us'       },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'About',        to: 'about'        },
  { label: 'Contact',      to: 'contact'      },
]

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 glass border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="hero" smooth duration={600} className="flex items-center gap-2.5 group" data-hover>
            <div className="w-15 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-glow-teal group-hover:shadow-[0_0_25px_rgba(0,201,167,0.8)] transition-all duration-300">
              <span className="text-dark-900 font-display font-black text-lg">MN</span>
            </div>
            <span className={`font-display font-bold text-xl tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`}>
              Dev<span className="text-brand-400">loper</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                smooth
                duration={600}
                offset={-80}
                data-hover
                className={`px-4 py-2 rounded-lg text-sm font-medium font-body transition-all duration-200
                  ${dark
                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  } cursor-none`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={() => setDark(!dark)}
              data-hover
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                dark ? 'text-gray-400 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
              }`}
            >
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* CTA */}
            <Link to="contact" smooth duration={600} offset={-80} className="hidden md:block">
              <button className="btn-primary text-sm py-2.5 px-5" data-hover>
                Get Started
              </button>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              data-hover
              className={`md:hidden p-2.5 rounded-xl transition-all ${dark ? 'text-white hover:bg-white/10' : 'text-gray-900 hover:bg-gray-100'}`}
            >
              {open ? <HiX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`fixed top-[72px] left-4 right-4 z-40 rounded-2xl glass border border-white/10 p-6 shadow-card`}
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={to}
                    smooth
                    duration={600}
                    offset={-80}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all
                      ${dark ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/10">
              <Link to="contact" smooth duration={600} offset={-80} onClick={() => setOpen(false)}>
                <button className="btn-primary w-full justify-center text-sm">Get Started →</button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
