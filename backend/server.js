import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'

dotenv.config()

const app  = express()
const PORT = process.env.PORT || 5000

/* ── Middleware ── */
app.use(express.json())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
}))

/* ── Rate limiting (max 5 emails per 15 min per IP) ── */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many requests. Please try again after 15 minutes.' },
})
app.use('/api/contact', limiter)

/* ── Email transporter ── */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use Gmail App Password
  },
})

/* ── Health check ── */
app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

/* ── Contact form endpoint ── */
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Validate
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' })
  }

  try {
    // Email to the business
    await transporter.sendMail({
      from: `"Nexora IT Website" <${process.env.EMAIL_USER}>`,
      to: process.env.NOTIFY_EMAIL || process.env.EMAIL_USER,
      subject: `[Nexora IT] New Enquiry: ${subject || 'Website Contact Form'}`,
      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: 'DM Sans', Arial, sans-serif; background: #060D13; color: #fff; padding: 40px; margin: 0;">
          <div style="max-width: 600px; margin: 0 auto; background: #0A1520; border-radius: 20px; overflow: hidden; border: 1px solid rgba(0,201,167,0.2);">
            <div style="background: linear-gradient(135deg, #00C9A7, #00a389); padding: 30px 40px;">
              <h1 style="margin: 0; color: #03080C; font-size: 22px; font-weight: 800;">New Project Enquiry 🚀</h1>
            </div>
            <div style="padding: 40px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 14px 0; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 100px;">Name</td>
                  <td style="padding: 14px 0; color: #fff; font-weight: 600;">${name}</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 14px 0; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Email</td>
                  <td style="padding: 14px 0;"><a href="mailto:${email}" style="color: #00C9A7; text-decoration: none;">${email}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 14px 0; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Subject</td>
                  <td style="padding: 14px 0; color: #fff;">${subject || '—'}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 0; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; vertical-align: top;">Message</td>
                  <td style="padding: 14px 0; color: #d1d5db; line-height: 1.7;">${message.replace(/\n/g, '<br>')}</td>
                </tr>
              </table>
              <a href="mailto:${email}" style="display: inline-block; margin-top: 30px; padding: 14px 30px; background: #00C9A7; color: #03080C; border-radius: 12px; font-weight: 700; text-decoration: none;">
                Reply to ${name} →
              </a>
            </div>
            <div style="padding: 20px 40px; background: rgba(0,0,0,0.3); color: #6b7280; font-size: 12px;">
              Received ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </div>
          </div>
        </body>
        </html>
      `,
    })

    // Auto-reply to user
    await transporter.sendMail({
      from: `"Nexora IT" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Got your message, ${name.split(' ')[0]}! We'll be in touch soon 🚀`,
      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; background: #f8fafc; padding: 40px; margin: 0;">
          <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 30px rgba(0,0,0,0.08);">
            <div style="background: linear-gradient(135deg, #00C9A7, #00a389); padding: 30px 40px;">
              <h1 style="margin: 0; color: #fff; font-size: 22px; font-weight: 800;">Thanks for reaching out! 🎉</h1>
            </div>
            <div style="padding: 40px; color: #1a1a2e;">
              <p style="font-size: 16px; margin-top: 0;">Hi <strong>${name.split(' ')[0]}</strong>,</p>
              <p style="color: #4a5568; line-height: 1.7;">
                We've received your message and our team will review it shortly.
                You can expect a response within <strong style="color: #00C9A7;">24 hours</strong> on business days.
              </p>
              <p style="color: #4a5568; line-height: 1.7;">
                For faster support, reach us on WhatsApp:
                <a href="https://wa.me/919999999999" style="color: #00C9A7; font-weight: 600;">+91 99999 99999</a>
              </p>
              <div style="background: #f0fdf9; border-left: 4px solid #00C9A7; padding: 16px 20px; border-radius: 0 12px 12px 0; margin: 24px 0;">
                <p style="margin: 0; font-size: 14px; color: #4a5568;"><strong>Your message:</strong></p>
                <p style="margin: 8px 0 0; font-size: 14px; color: #6b7280; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
              </div>
              <p style="color: #4a5568;">Talk soon,<br/><strong style="color: #1a1a2e;">The Nexora IT Team</strong></p>
            </div>
            <div style="padding: 20px 40px; background: #f8fafc; color: #9ca3af; font-size: 12px; text-align: center;">
              © ${new Date().getFullYear()} Nexora IT · Pune, Maharashtra, India ·
              <a href="https://nexorait.in" style="color: #00C9A7;">nexorait.in</a>
            </div>
          </div>
        </body>
        </html>
      `,
    })

    res.json({ success: true, message: 'Email sent successfully.' })
  } catch (err) {
    console.error('Email error:', err)
    res.status(500).json({ error: 'Failed to send email. Please try WhatsApp.' })
  }
})

app.listen(PORT, () => {
  console.log(`\n🚀 Nexora IT Backend running on http://localhost:${PORT}`)
  console.log(`📧 Email: ${process.env.EMAIL_USER || 'NOT SET — configure .env'}`)
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`)
})
