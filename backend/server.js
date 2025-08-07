const express = require('express');
const path = require('path');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));
app.use('/css', express.static(path.join(__dirname, '../css')));
app.use('/js', express.static(path.join(__dirname, '../js')));
app.use('/images', express.static(path.join(__dirname, '../images')));

// Email transporter configuration (using Gmail as example)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    }
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, service, message } = req.body;
        
        // Validate required fields
        if (!name || !email || !service || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid email format' 
            });
        }
        
        // Email content
        const mailOptions = {
            from: process.env.EMAIL_USER || 'your-email@gmail.com',
            to: process.env.CONTACT_EMAIL || 'info@supplymax.com',
            subject: `New Contact Form Submission - ${service}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2c5aa0;">New Contact Form Submission</h2>
                    <div style="background: #f8faff; padding: 20px; border-radius: 10px; margin: 20px 0;">
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Service Interest:</strong> ${service}</p>
                    </div>
                    <div style="background: white; padding: 20px; border-left: 4px solid #2c5aa0;">
                        <h3>Message:</h3>
                        <p style="line-height: 1.6;">${message}</p>
                    </div>
                    <div style="margin-top: 20px; padding: 15px; background: #e8f4fd; border-radius: 5px;">
                        <p style="margin: 0; color: #666; font-size: 14px;">
                            This message was sent from the SupplyMax website contact form.
                        </p>
                    </div>
                </div>
            `
        };
        
        // Auto-reply to customer
        const autoReplyOptions = {
            from: process.env.EMAIL_USER || 'your-email@gmail.com',
            to: email,
            subject: 'Thank you for contacting SupplyMax',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
                        <h1 style="margin: 0;">SupplyMax</h1>
                        <p style="margin: 10px 0 0 0; opacity: 0.9;">Thank you for reaching out!</p>
                    </div>
                    <div style="padding: 30px; background: white; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <p>Dear ${name},</p>
                        <p>Thank you for your interest in our ${service.toLowerCase()} services. We have received your message and our team will get back to you within 24 hours.</p>
                        <p>Here's what happens next:</p>
                        <ul style="color: #666; line-height: 1.8;">
                            <li>Our team will review your inquiry</li>
                            <li>We'll prepare a customized response based on your needs</li>
                            <li>You'll receive a detailed reply within 24 hours</li>
                        </ul>
                        <p>If you have any urgent questions, please don't hesitate to call us at <strong>+1 (555) 123-4567</strong>.</p>
                        <div style="margin: 30px 0; padding: 20px; background: #f8faff; border-radius: 8px; border-left: 4px solid #2c5aa0;">
                            <h4 style="margin: 0 0 10px 0; color: #2c5aa0;">Your Message Summary:</h4>
                            <p style="margin: 0; color: #666;">"${message}"</p>
                        </div>
                        <p>Best regards,<br>The SupplyMax Team</p>
                    </div>
                    <div style="text-align: center; padding: 20px; color: #666; font-size: 14px;">
                        <p>SupplyMax - Your Premier Supply Partner</p>
                        <p>123 Industrial Boulevard, Supply City, SC 12345</p>
                        <p>+1 (555) 123-4567 | info@supplymax.com</p>
                    </div>
                </div>
            `
        };
        
        // Send emails (comment out in development if you don't have email configured)
        try {
            await transporter.sendMail(mailOptions);
            await transporter.sendMail(autoReplyOptions);
            console.log('Emails sent successfully');
        } catch (emailError) {
            console.log('Email sending failed (demo mode):', emailError.message);
            // In production, you might want to still return success
            // and handle email failures separately
        }
        
        // Log the submission for demo purposes
        console.log('Contact form submission:', {
            timestamp: new Date().toISOString(),
            name,
            email,
            service,
            message: message.substring(0, 100) + '...'
        });
        
        res.json({ 
            success: true, 
            message: 'Thank you for your message! We\'ll get back to you soon.' 
        });
        
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Sorry, there was an error sending your message. Please try again.' 
        });
    }
});

// API endpoint to get company info
app.get('/api/info', (req, res) => {
    res.json({
        company: 'SupplyMax',
        services: ['Coffee Warehouse', 'Construction Materials'],
        established: 2010,
        clients: '500+',
        experience: '10+ years',
        support: '24/7',
        contact: {
            phone: '+1 (555) 123-4567',
            email: 'info@supplymax.com',
            address: '123 Industrial Boulevard, Supply City, SC 12345'
        }
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ 
        success: false, 
        message: 'Internal server error' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
🚀 SupplyMax Server is running!
📍 URL: http://localhost:${PORT}
📧 Contact API: http://localhost:${PORT}/api/contact
📊 Health Check: http://localhost:${PORT}/api/health
ℹ️  Company Info: http://localhost:${PORT}/api/info

Server started at ${new Date().toLocaleString()}
    `);
});

module.exports = app;