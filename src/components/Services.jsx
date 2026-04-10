import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FiBook, FiGlobe, FiCpu, FiTool,
  FiArrowRight, FiCheck,
} from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'
import { MdOutlineInventory2 } from 'react-icons/md'

const SERVICES = [
  {
    icon: <HiOutlineAcademicCap size={28} />,
    tag: '01',
    title: 'Academic Projects',
    subtitle: 'Student-Friendly Solutions',
    description:
      'Complete final-year and mini-projects for college students — from ideation, coding, documentation, to presentation support. All domains covered.',
    features: ['All tech stacks', 'Documentation included', 'PPT & viva support', 'Affordable rates'],
    color: 'brand',
    gradient: 'from-brand-500/20 to-brand-500/5',
    border: 'group-hover:border-brand-500/40',
    glow: 'group-hover:shadow-glow-teal',
  },
  {
    icon: <FiGlobe size={28} />,
    tag: '02',
    title: 'Business Websites',
    subtitle: 'Stunning Web Presence',
    description:
      'Modern, responsive websites for small businesses, restaurants, portfolios, and startups. Built with the latest frameworks for speed and SEO.',
    features: ['Responsive design', 'SEO optimized', 'CMS integration', 'Fast delivery'],
    color: 'coral',
    gradient: 'from-coral-500/20 to-coral-500/5',
    border: 'group-hover:border-coral-500/40',
    glow: 'group-hover:shadow-glow-coral',
  },
  {
    icon: <MdOutlineInventory2 size={28} />,
    tag: '03',
    title: 'Custom Software',
    subtitle: 'Tailored Systems',
    description:
      'Inventory management, delivery tracking, billing systems, and custom web apps built exactly to your business workflow and requirements.',
    features: ['Inventory systems', 'Delivery tracking', 'Billing & invoicing', 'Custom dashboards'],
    color: 'brand',
    gradient: 'from-brand-500/20 to-brand-500/5',
    border: 'group-hover:border-brand-500/40',
    glow: 'group-hover:shadow-glow-teal',
  },
  {
    icon: <FiTool size={28} />,
    tag: '04',
    title: 'Bug Fixes & Tasks',
    subtitle: 'Quick Turnaround',
    description:
      'Stuck on a bug? Need a feature added? We handle small fixes, code reviews, API integrations, and one-off development tasks quickly.',
    features: ['Same-day fixes', 'Code reviews', 'API integrations', 'Feature additions'],
    color: 'coral',
    gradient: 'from-coral-500/20 to-coral-500/5',
    border: 'group-hover:border-coral-500/40',
    glow: 'group-hover:shadow-glow-coral',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

function ServiceCard({ service, i, dark }) {
  const isCorал = service.color === 'coral'
  return (
    <motion.div
      custom={i}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`glass-card group p-8 border transition-all duration-400 relative overflow-hidden ${service.border} ${service.glow}`}
      data-hover
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Tag */}
      <div className={`absolute top-6 right-6 font-mono text-xs font-medium ${isCorал ? 'text-coral-500/50' : 'text-brand-500/50'} group-hover:opacity-100 transition-all`}>
        {service.tag}
      </div>

      <div className="relative z-10">
        {/* Icon */}
        <div className={`mb-6 w-14 h-14 rounded-2xl flex items-center justify-center
          ${isCorал ? 'bg-coral-500/10 text-coral-400 group-hover:bg-coral-500/20 group-hover:shadow-glow-coral'
                    : 'bg-brand-500/10 text-brand-400 group-hover:bg-brand-500/20 group-hover:shadow-glow-teal'}
          transition-all duration-300`}
        >
          {service.icon}
        </div>

        <p className={`text-xs font-mono font-medium tracking-widest mb-2 ${isCorал ? 'text-coral-400' : 'text-brand-400'}`}>
          {service.subtitle.toUpperCase()}
        </p>
        <h3 className={`text-2xl font-display font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
          {service.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-6 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          {service.description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-6">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm">
              <FiCheck size={14} className={isCorал ? 'text-coral-400' : 'text-brand-400'} />
              <span className={dark ? 'text-gray-300' : 'text-gray-700'}>{f}</span>
            </li>
          ))}
        </ul>

        <button className={`flex items-center gap-1 text-sm font-semibold group/btn transition-all
          ${isCorал ? 'text-coral-400 hover:text-coral-300' : 'text-brand-400 hover:text-brand-300'}`}
          data-hover
        >
          Learn More
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </motion.div>
  )
}

export default function Services({ dark }) {
  return (
    <section id="services" className="section-padding">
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
              <FiCpu size={14} />
              What We Do
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-6"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>Services Built</span>
            <br />
            <span className="text-gradient">For Your Needs</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg max-w-2xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Whether you're a student, a startup, or an established business —
            we have the right solution for you.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} i={i} dark={dark} />
          ))}
        </div>
      </div>
    </section>
  )
}
