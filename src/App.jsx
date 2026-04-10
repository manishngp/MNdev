import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Services   from './components/Services'
import Portfolio  from './components/Portfolio'
import WhyUs      from './components/WhyUs'
import Testimonials from './components/Testimonials'
import About      from './components/About'
import Contact    from './components/Contact'
import Footer     from './components/Footer'
import CustomCursor from './components/CustomCursor'
import PageLoader from './components/PageLoader'

export default function App() {
  const [dark, setDark]       = useState(true)
  const [loading, setLoading] = useState(true)

  // Apply dark/light class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark',  dark)
    document.documentElement.classList.toggle('light', !dark)
  }, [dark])

  // Simulate loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <PageLoader />

  return (
    <div className={`relative min-h-screen font-body transition-colors duration-500 ${dark ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <CustomCursor />

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/8 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-coral-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className={`absolute inset-0 grid-bg opacity-60 ${!dark ? 'opacity-20' : ''}`} />
      </div>

      <div className="relative z-10">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Hero dark={dark} />
          <Services dark={dark} />
          <Portfolio dark={dark} />
          <WhyUs dark={dark} />
          <Testimonials dark={dark} />
          <About dark={dark} />
          <Contact dark={dark} />
        </main>
        <Footer dark={dark} />
      </div>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: dark ? '#0A1520' : '#fff',
            color: dark ? '#fff' : '#1a1a2e',
            border: '1px solid rgba(0,201,167,0.3)',
            borderRadius: '12px',
            fontFamily: 'DM Sans, sans-serif',
          },
        }}
      />
    </div>
  )
}
