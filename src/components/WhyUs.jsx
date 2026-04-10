import { motion } from 'framer-motion'
import {
  FiZap, FiDollarSign, FiUsers, FiHeadphones,
  FiShield, FiStar,
} from 'react-icons/fi'

const FEATURES = [
  {
    icon: <FiZap size={24} />,
    title: 'Lightning Fast Delivery',
    description: 'We sprint, not crawl. Most projects delivered within agreed timelines — often before deadline.',
    stat: '48h',
    statLabel: 'Avg. Response Time',
    color: 'brand',
  },
  {
    icon: <FiDollarSign size={24} />,
    title: 'Affordable Pricing',
    description: 'Transparent pricing with no hidden fees. Premium quality at student-friendly and startup-friendly rates.',
    stat: '40%',
    statLabel: 'Below Market Rate',
    color: 'coral',
  },
  {
    icon: <FiUsers size={24} />,
    title: 'Student Friendly',
    description: 'We understand student budgets and deadlines. Special packages and flexible payment options available.',
    stat: '150+',
    statLabel: 'Students Served',
    color: 'brand',
  },
  {
    icon: <FiHeadphones size={24} />,
    title: 'Professional Support',
    description: 'Dedicated support on WhatsApp, email, and calls. We stay with you even after delivery.',
    stat: '24/7',
    statLabel: 'Support Availability',
    color: 'coral',
  },
  {
    icon: <FiShield size={24} />,
    title: 'Quality Guarantee',
    description: 'Every project goes through rigorous testing. Free revisions included until you\'re fully satisfied.',
    stat: '100%',
    statLabel: 'Satisfaction Rate',
    color: 'brand',
  },
  {
    icon: <FiStar size={24} />,
    title: 'Experienced Team',
    description: '3+ years of experience across web dev, mobile, AI, and enterprise software solutions.',
    stat: '3+',
    statLabel: 'Years Experience',
    color: 'coral',
  },
]

export default function WhyUs({ dark }) {
  return (
    <section id="why-us" className="section-padding relative">
      {/* Decorative line */}
      <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              <FiStar size={14} />
              Why Choose Us
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-5"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>The MN Devs</span>
            <br />
            <span className="text-gradient">Advantage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            We're not just a dev shop. We're your tech partner — invested in your success.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const isCoral = feature.color === 'coral'
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`glass-card group p-7 border relative overflow-hidden transition-all duration-400
                  ${isCoral ? 'hover:border-coral-500/40 hover:shadow-glow-coral' : 'hover:border-brand-500/40 hover:shadow-glow-teal'}`}
                data-hover
              >
                {/* Bg hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  ${isCoral ? 'bg-gradient-to-br from-coral-500/8 to-transparent' : 'bg-gradient-to-br from-brand-500/8 to-transparent'}`}
                />

                <div className="relative z-10">
                  {/* Icon + stat */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                      ${isCoral
                        ? 'bg-coral-500/10 text-coral-400 group-hover:bg-coral-500/20'
                        : 'bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20'
                      }`}
                    >
                      {feature.icon}
                    </div>

                    <div className="text-right">
                      <div className={`text-2xl font-display font-black ${isCoral ? 'text-coral-400' : 'text-brand-400'}`}>
                        {feature.stat}
                      </div>
                      <div className={`text-[11px] font-mono ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                        {feature.statLabel}
                      </div>
                    </div>
                  </div>

                  <h3 className={`text-lg font-display font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 glass-card p-10 text-center border-brand-500/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-brand-500/10 to-brand-500/5" />
          <div className="relative z-10">
            <h3 className={`text-3xl font-display font-black mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
              Ready to Start Your Project?
            </h3>
            <p className={`mb-8 max-w-lg mx-auto ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Let's talk about your idea and turn it into reality — fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn-primary">
                Start a Project →
              </a>
              <a
                href="https://wa.me/918766854441"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                data-hover
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
