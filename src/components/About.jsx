import { motion } from 'framer-motion'
import { FiCode, FiTarget, FiHeart } from 'react-icons/fi'

const TECH_STACK = [
  'React', 'Next.js', 'Node.js', 'Python', 'TypeScript',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS',
  'React Native', 'FastAPI', 'GraphQL', 'Tailwind CSS',
]

const TIMELINE = [
  { year: '2024', title: 'Founded', desc: 'Started as a solo dev helping college students with projects.' },
  { year: '2024', title: 'Expanded', desc: 'Grew to a team of 4. Started serving small businesses.' },
  { year: '2025', title: 'Scaled Up', desc: '100+ projects delivered. Custom software division launched.' },
  { year: '2026', title: 'Today',    desc: '200+ projects, 150+ clients, and growing stronger every month.' },
]

export default function About({ dark }) {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-label">
                <FiHeart size={14} />
                Our Story
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl mb-6 leading-tight">
                <span className={dark ? 'text-white' : 'text-gray-900'}>Built By Developers,</span>
                <br />
                <span className="text-gradient">For Dreamers.</span>
              </h2>
              <p className={`text-lg leading-relaxed mb-5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                M N Devloper was born from a simple frustration: finding affordable, quality tech help was hard
                — especially for students and small business owners. So we built the solution ourselves.
              </p>
              <p className={`leading-relaxed mb-8 ${dark ? 'text-gray-500' : 'text-gray-600'}`}>
                Today, we're a passionate team of developers, designers, and problem-solvers who believe
                great software shouldn't be a luxury. We work with students finishing their degrees, startups
                launching MVPs, and businesses automating their operations.
              </p>

              {/* Values */}
              <div className="space-y-4">
                {[
                  { icon: <FiCode />, title: 'Clean Code', desc: 'We write maintainable, well-documented code you can actually understand.' },
                  { icon: <FiTarget />, title: 'Goal-Oriented', desc: 'We focus on your outcome, not just deliverables.' },
                  { icon: <FiHeart />, title: 'Client-First', desc: 'Your success is our KPI. Were not done until you\'re satisfied.' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-4 group" data-hover>
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-all">
                      {icon}
                    </div>
                    <div>
                      <div className={`font-semibold font-display mb-0.5 ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</div>
                      <div className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-600'}`}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right */}
          <div>
            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-10"
            >
              <h3 className={`font-display font-bold text-xl mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
                Our Journey
              </h3>
              <div className="space-y-4 relative">
                <div className="absolute left-[22px] top-4 bottom-4 w-px bg-gradient-to-b from-brand-500/60 via-brand-500/20 to-transparent" />
                {TIMELINE.map((t, i) => (
                  <motion.div
                    key={t.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-5"
                  >
                    <div className="w-11 h-11 rounded-full border-2 border-brand-500 bg-dark-800 flex items-center justify-center flex-shrink-0 relative z-10">
                      <span className="text-brand-400 font-mono font-bold text-xs">{t.year.slice(2)}</span>
                    </div>
                    <div className="glass-card p-4 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-display font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{t.title}</span>
                        <span className="text-xs font-mono text-brand-500/70">{t.year}</span>
                      </div>
                      <p className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-600'}`}>{t.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className={`font-display font-bold text-xl mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
                Our Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-mono border transition-all
                      ${dark
                        ? 'bg-white/5 text-gray-300 border-white/10 hover:border-brand-500/40 hover:text-brand-400'
                        : 'bg-gray-100 text-gray-700 border-gray-200 hover:border-brand-500/40 hover:text-brand-600'
                      }`}
                    data-hover
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
