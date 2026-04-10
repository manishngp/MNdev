import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi'

const CATEGORIES = ['All', 'Academic', 'Business', 'Software', 'Bug Fix']

const PROJECTS = [
  {
    id: 1,
    title: 'SmartInventory Pro',
    category: 'Software',
    description: 'Real-time inventory management with barcode scanning, low-stock alerts, and analytics dashboard.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    color: 'brand',
    emoji: '📦',
    year: '2024',
  },
  {
    id: 2,
    title: 'EduTrack Final Year Portal',
    category: 'Academic',
    description: 'College project management system for students and faculty with submission tracking and grading.',
    tech: ['Next.js', 'Prisma', 'MySQL', 'Tailwind'],
    color: 'coral',
    emoji: '🎓',
    year: '2024',
  },
  {
    id: 3,
    title: 'Flavora Restaurant Site',
    category: 'Business',
    description: 'Stunning restaurant website with online menu, table reservations, and Google Maps integration.',
    tech: ['React', 'Framer Motion', 'Strapi', 'AWS'],
    color: 'brand',
    emoji: '🍽️',
    year: '2024',
  },
  {
    id: 4,
    title: 'DeliveryOS Tracker',
    category: 'Software',
    description: 'End-to-end delivery management with real-time GPS tracking, driver app, and customer notifications.',
    tech: ['React Native', 'Socket.io', 'Express', 'MongoDB'],
    color: 'coral',
    emoji: '🚚',
    year: '2023',
  },
  {
    id: 5,
    title: 'AI Chatbot for E-commerce',
    category: 'Academic',
    description: 'NLP-powered customer service chatbot integrated with WooCommerce for order tracking and support.',
    tech: ['Python', 'FastAPI', 'OpenAI', 'React'],
    color: 'brand',
    emoji: '🤖',
    year: '2024',
  },
  {
    id: 6,
    title: 'LexaLaw Firm Website',
    category: 'Business',
    description: 'Professional law firm website with case enquiry form, team profiles, and blog section.',
    tech: ['Next.js', 'Sanity CMS', 'Vercel', 'Tailwind'],
    color: 'coral',
    emoji: '⚖️',
    year: '2023',
  },
]

const TECH_COLORS = {
  React: '#61dafb', 'Next.js': '#fff', 'Node.js': '#68a063', Python: '#ffd845',
  PostgreSQL: '#336791', MongoDB: '#47a248', MySQL: '#00758f', Redis: '#d82c20',
  Prisma: '#5a67d8', Tailwind: '#38bdf8', 'Framer Motion': '#bb7af3',
  Express: '#aaa', FastAPI: '#059669', 'Socket.io': '#fff', AWS: '#ff9900',
  Strapi: '#4945ff', Vercel: '#fff', Sanity: '#f03e2f', 'React Native': '#61dafb',
  OpenAI: '#10a37f',
}

export default function Portfolio({ dark }) {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === active)

  return (
    <section id="portfolio" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              <FiFolder size={14} />
              Our Work
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-5"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>Projects We're</span>
            <br />
            <span className="text-gradient">Proud Of</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            A curated selection of projects we've shipped for students, startups and businesses.
          </motion.p>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              data-hover
              className={`px-5 py-2 rounded-full text-sm font-medium font-body transition-all duration-300
                ${active === cat
                  ? 'bg-brand-500 text-dark-900 shadow-glow-teal'
                  : dark
                    ? 'glass text-gray-400 hover:text-white hover:border-brand-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card group relative overflow-hidden border transition-all duration-400 hover:border-brand-500/30 hover:shadow-card"
                data-hover
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  ${project.color === 'brand'
                    ? 'bg-gradient-to-br from-brand-500/8 to-transparent'
                    : 'bg-gradient-to-br from-coral-500/8 to-transparent'
                  }`}
                />

                <div className="relative z-10 p-7">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="text-4xl">{project.emoji}</div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-full border
                        ${project.color === 'brand'
                          ? 'text-brand-400 border-brand-500/30 bg-brand-500/10'
                          : 'text-coral-400 border-coral-500/30 bg-coral-500/10'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <h3 className={`text-xl font-display font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className={`text-xs px-2.5 py-1 rounded-lg font-mono
                          ${dark ? 'bg-white/5 text-gray-400 border border-white/10' : 'bg-gray-100 text-gray-600'}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-mono ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                      {project.year}
                    </span>
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <button
                        data-hover
                        className={`p-2 rounded-lg transition-all
                          ${project.color === 'brand'
                            ? 'text-brand-400 hover:bg-brand-500/10'
                            : 'text-coral-400 hover:bg-coral-500/10'
                          }`}
                      >
                        <FiGithub size={16} />
                      </button>
                      <button
                        data-hover
                        className={`p-2 rounded-lg transition-all
                          ${project.color === 'brand'
                            ? 'text-brand-400 hover:bg-brand-500/10'
                            : 'text-coral-400 hover:bg-coral-500/10'
                          }`}
                      >
                        <FiExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
