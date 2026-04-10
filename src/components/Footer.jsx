import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import {
  FiGithub, FiTwitter, FiLinkedin, FiInstagram,
  FiArrowUp, FiMail,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const SOCIAL_LINKS = [
  { icon: <FiGithub size={18} />,    href: 'https://github.com/manishngp',     label: 'GitHub'    },
  { icon: <FiTwitter size={18} />,   href: 'https://twitter.com/',    label: 'Twitter'   },
  { icon: <FiLinkedin size={18} />,  href: 'https://linkedin.com/in/',label: 'LinkedIn'  },
  { icon: <FiInstagram size={18} />, href: 'https://instagram.com/',  label: 'Instagram' },
  { icon: <FaWhatsapp size={18} />,  href: 'https://wa.me/918766854441',      label: 'WhatsApp'  },
]

const QUICK_LINKS = [
  { label: 'Services',     to: 'services'     },
  { label: 'Portfolio',    to: 'portfolio'    },
  { label: 'Why Choose Us', to: 'why-us'       },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'About Us',     to: 'about'        },
  { label: 'Contact',      to: 'contact'      },
]

const SERVICES_LIST = [
  'Academic Projects',
  'Business Websites',
  'Inventory Systems',
  'Delivery Software',
  'Bug Fixing',
  'API Integration',
]

export default function Footer({ dark }) {
  return (
    <footer className={`relative border-t ${dark ? 'border-white/[0.06]' : 'border-gray-200'}`}>
      {/* Top glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-15 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-glow-teal">
                <span className="text-dark-900 font-display font-black text-lg">MN</span>
              </div>
              <span className={`font-display font-bold text-xl ${dark ? 'text-white' : 'text-gray-900'}`}>
                Dev<span className="text-brand-400">loper</span>
              </span>
            </div>

            <p className={`text-sm leading-relaxed mb-6 max-w-xs ${dark ? 'text-gray-500' : 'text-gray-600'}`}>
              Your trusted tech partner for academic projects, business websites, and custom software solutions.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  data-hover
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300
                    ${dark
                      ? 'border-white/10 text-gray-500 hover:text-brand-400 hover:border-brand-500/40 hover:bg-brand-500/10'
                      : 'border-gray-200 text-gray-500 hover:text-brand-600 hover:border-brand-500/40 hover:bg-brand-500/5'
                    }`}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className={`font-display font-bold text-sm tracking-widest mb-5 ${dark ? 'text-white' : 'text-gray-900'}`}>
              NAVIGATION
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    smooth
                    duration={600}
                    offset={-80}
                    data-hover
                    className={`text-sm cursor-none transition-all duration-200 flex items-center gap-1 group
                      ${dark ? 'text-gray-500 hover:text-brand-400' : 'text-gray-600 hover:text-brand-600'}`}
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-brand-500 transition-all duration-200 inline-block" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={`font-display font-bold text-sm tracking-widest mb-5 ${dark ? 'text-white' : 'text-gray-900'}`}>
              SERVICES
            </h4>
            <ul className="space-y-3">
              {SERVICES_LIST.map((s) => (
                <li key={s}>
                  <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-600'}`}>
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / CTA */}
          <div>
            <h4 className={`font-display font-bold text-sm tracking-widest mb-5 ${dark ? 'text-white' : 'text-gray-900'}`}>
              REACH US
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:hello@nexorait.in"
                data-hover
                className={`flex items-center gap-2 text-sm transition-colors
                  ${dark ? 'text-gray-500 hover:text-brand-400' : 'text-gray-600 hover:text-brand-600'}`}
              >
                <FiMail size={14} />
                manishngpdoc@gmail.com
              </a>
              <a
                href="https://wa.me/918766854441"
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="flex items-center gap-2 text-sm text-green-500 hover:text-green-400 transition-colors"
              >
                <FaWhatsapp size={14} />
                +91 87668 54441
              </a>

              <div className={`mt-4 p-4 rounded-xl border ${dark ? 'border-brand-500/20 bg-brand-500/5' : 'border-brand-500/20 bg-brand-500/5'}`}>
                <p className={`text-xs mb-3 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Ready to start your next project?
                </p>
                <Link to="contact" smooth duration={600} offset={-80}>
                  <button
                    data-hover
                    className="w-full py-2.5 px-4 bg-brand-500 text-dark-900 rounded-lg font-semibold text-sm hover:bg-brand-400 transition-all shadow-glow-teal"
                  >
                    Start a Project →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t mb-8 ${dark ? 'border-white/[0.06]' : 'border-gray-200'}`} />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
            © {new Date().getFullYear()} M N Devs. All rights reserved. Built with ❤️ in Chikhli, India.
          </p>
          <div className="flex gap-5">
            {/* 'Privacy Policy', 'Terms of Service',  */}

            {['Refund Policy'].map((item) => (
              <a
                key={item}
                href="#"
                data-hover
                className={`text-xs transition-colors ${dark ? 'text-gray-600 hover:text-gray-400' : 'text-gray-400 hover:text-gray-600'}`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        data-hover
        className="fixed bottom-6 right-6 w-11 h-11 rounded-xl bg-brand-500 text-dark-900 flex items-center justify-center shadow-glow-teal hover:shadow-[0_0_30px_rgba(0,201,167,0.8)] transition-all z-40"
      >
        <FiArrowUp size={18} />
      </motion.button>
    </footer>
  )
}
