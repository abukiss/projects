import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet())
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use(limiter)

// Contact form rate limiting (more restrictive)
const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // limit each IP to 5 contact form submissions per windowMs
  message: 'Too many contact form submissions, please try again later.'
})

// Nodemailer configuration (you'll need to configure this with actual email credentials)
const createTransporter = () => {
  // For development, you can use a service like Ethereal Email or configure with your SMTP settings
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'localhost',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'your-email@domain.com',
      pass: process.env.SMTP_PASS || 'your-password'
    }
  })
}

// Contact form endpoint
app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Name, email, and message are required fields'
      })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Invalid email format'
      })
    }

    // Create email content
    const emailContent = `
      New Contact Form Submission from Omega Electromechanical Website
      
      Name: ${name}
      Email: ${email}
      Phone: ${phone || 'Not provided'}
      Service Interest: ${service || 'Not specified'}
      
      Message:
      ${message}
      
      ---
      Sent from: ${req.ip}
      Time: ${new Date().toISOString()}
    `

    // In production, you would send actual emails
    // For development, we'll just log the submission
    console.log('Contact form submission received:')
    console.log(emailContent)

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    res.json({
      success: true,
      message: 'Thank you for your message. We will get back to you soon!'
    })

    // In production, uncomment and configure the email sending:
    /*
    const transporter = createTransporter()
    
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || 'noreply@omegaelectromech.com',
      to: process.env.TO_EMAIL || 'info@omegaelectromech.com',
      subject: `New Contact Form Submission from ${name}`,
      text: emailContent,
      replyTo: email
    })
    */

  } catch (error) {
    console.error('Contact form error:', error)
    res.status(500).json({
      error: 'Failed to send message. Please try again later.'
    })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Serve static files from the React app build
app.use(express.static(path.join(__dirname, '../dist')))

// Catch all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error)
  res.status(500).json({
    error: 'Internal server error'
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📧 Contact form endpoint: http://localhost:${PORT}/api/contact`)
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`)
})