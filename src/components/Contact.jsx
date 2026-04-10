import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiMail, FiPhone, FiMapPin, FiMessageCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'
import axios from 'axios'

const CONTACT_INFO = [
  {
    icon: <FiMail size={20} />,
    label: 'Email Us',
    value: 'manishngpdoc@gmail.com',
    href: 'mailto:manishngpdoc@gmail.com',
    color: 'brand',
  },
  {
    icon: <FiPhone size={20} />,
    label: 'Call Us',
    value: '+91 87668 54441',
    href: 'tel:+918766854441',
    color: 'coral',
  },
  {
    icon: <FiMapPin size={20} />,
    label: 'Location',
    value: 'Chikhli, Maharashtra, India',
    href: null,
    color: 'brand',
  },
]

export default function Contact({ dark }) {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.')
      return
    }
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      toast.success('Message sent! We\'ll get back to you within 24 hours. 🚀')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error('Oops! Something went wrong. Please try WhatsApp instead.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = `w-full px-4 py-3.5 rounded-xl border text-sm font-body transition-all duration-300 outline-none
    ${dark
      ? 'bg-white/[0.04] border-white/10 text-white placeholder-gray-600 focus:border-brand-500/60 focus:bg-white/[0.06] focus:shadow-glow-teal'
      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/30'
    }`

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">
              <FiSend size={14} />
              Get In Touch
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl mb-5"
          >
            <span className={dark ? 'text-white' : 'text-gray-900'}>Let's Build</span>
            <br />
            <span className="text-gradient">Something Great</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Have a project in mind? Drop us a message and we'll respond within 24 hours.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {CONTACT_INFO.map((info) => {
              const isCoral = info.color === 'coral'
              const content = (
                <div
                  key={info.label}
                  className={`glass-card p-6 border flex gap-4 items-start transition-all duration-300
                    ${isCoral ? 'hover:border-coral-500/30' : 'hover:border-brand-500/30'}`}
                  data-hover
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0
                    ${isCoral ? 'bg-coral-500/10 text-coral-400' : 'bg-brand-500/10 text-brand-400'}`}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <p className={`text-xs font-mono tracking-widest mb-1 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                      {info.label.toUpperCase()}
                    </p>
                    <p className={`font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{info.value}</p>
                  </div>
                </div>
              )
              return info.href
                ? <a key={info.label} href={info.href}>{content}</a>
                : <div key={info.label}>{content}</div>
            })}

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/918766854441?text=Hi%20MNdevs%20!%20I%20need%20help%20with%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              data-hover
              className="flex items-center gap-4 p-6 rounded-2xl border border-green-500/30 bg-green-500/10
                hover:bg-green-500/15 hover:border-green-500/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(34,197,94,0.4)] group-hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all">
                <FiMessageCircle size={22} className="text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-green-400">Chat on WhatsApp</p>
                <p className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                  Fastest way to reach us — we reply in minutes!
                </p>
              </div>
            </motion.a>

            {/* Response time card */}
            <div className="glass-card p-6 border border-brand-500/15">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Available Now</span>
              </div>
              <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                We typically respond within <span className="text-brand-400 font-semibold">2–4 hours</span> on
                business days. For urgent requests, use WhatsApp.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 sm:p-10 border border-white/[0.08] space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-xs font-mono tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                    NAME *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-xs font-mono tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                    EMAIL *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-mono tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                  SUBJECT
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Final Year Project / Business Website"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={`block text-xs font-mono tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                  MESSAGE *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell us about your project — what you need, your timeline, and budget..."
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.01, y: loading ? 0 : -1 }}
                whileTap={{ scale: 0.99 }}
                data-hover
                className={`w-full py-4 rounded-xl font-display font-semibold text-base flex items-center justify-center gap-2
                  transition-all duration-300 relative overflow-hidden
                  ${loading
                    ? 'bg-brand-500/50 text-dark-900/70 cursor-not-allowed'
                    : 'bg-brand-500 text-dark-900 hover:bg-brand-400 shadow-glow-teal hover:shadow-[0_0_40px_rgba(0,201,167,0.7)]'
                  }`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-dark-900/50 border-t-dark-900 rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={17} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className={`text-xs text-center ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                By submitting, you agree to our privacy policy. We never spam.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
