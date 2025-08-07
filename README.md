# SupplyMax - Coffee Warehouse & Construction Materials Website

A modern, responsive fullstack website for SupplyMax, a company providing coffee warehouse solutions and construction material supply services.

## 🚀 Features

### Frontend
- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Interactive**: Smooth scrolling, hover effects, and animated counters
- **Accessibility**: Semantic HTML and proper contrast ratios
- **Performance**: Optimized CSS and JavaScript for fast loading

### Backend
- **Node.js/Express**: Robust server architecture
- **Contact Form**: Professional email handling with auto-replies
- **API Endpoints**: RESTful API for company information
- **Email Integration**: Nodemailer for professional email communications
- **Error Handling**: Comprehensive error handling and validation

## 📁 Project Structure

```
supplymax-website/
├── public/
│   └── index.html          # Main HTML file
├── css/
│   └── style.css           # Modern CSS styles
├── js/
│   └── script.js           # Interactive JavaScript
├── backend/
│   └── server.js           # Express server
├── images/                 # Image assets (placeholder)
├── package.json           # Node.js dependencies
├── .env.example           # Environment variables template
└── README.md              # Project documentation
```

## 🛠 Installation & Setup

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (comes with Node.js)

### 1. Clone/Download the Project
```bash
# If using git
git clone <repository-url>
cd supplymax-website

# Or extract the project files to a folder
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy the environment template
cp .env.example .env

# Edit .env with your actual values
# For email functionality, you'll need:
# - Gmail account with App Password enabled
# - Or any other SMTP service credentials
```

### 4. Start the Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

### 5. Access the Website
Open your browser and navigate to:
- **Website**: http://localhost:3000
- **API Health**: http://localhost:3000/api/health
- **Company Info**: http://localhost:3000/api/info

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #2c5aa0 (Trust, professionalism)
- **Gradient Hero**: #667eea to #764ba2 (Modern, engaging)
- **Accent Orange**: #ff6b6b (Call-to-action, energy)
- **Coffee Theme**: Warm oranges and browns for coffee section
- **Construction Theme**: Blues and grays for construction section

### Typography
- **Font**: Inter (Google Fonts) - Modern, readable
- **Hierarchy**: Clear heading structure (h1-h4)
- **Spacing**: Consistent vertical rhythm

### Responsive Breakpoints
- **Desktop**: 1200px+ (Full layout)
- **Tablet**: 768px-1199px (Adapted grid)
- **Mobile**: <768px (Stacked layout, mobile menu)

## 🔧 Customization

### Content Updates
1. **Company Information**: Update in `public/index.html`
2. **Contact Details**: Update in both HTML and `backend/server.js`
3. **Services**: Modify the service cards and material sections
4. **Styling**: Customize colors and fonts in `css/style.css`

### Adding New Sections
1. Add HTML structure in `public/index.html`
2. Add corresponding CSS in `css/style.css`
3. Add JavaScript interactions in `js/script.js` if needed

### Email Configuration
1. Copy `.env.example` to `.env`
2. Configure your email service credentials
3. For Gmail:
   - Enable 2-Factor Authentication
   - Generate an App Password
   - Use the App Password in EMAIL_PASS

## 📧 Email Features

### Contact Form
- **Validation**: Client and server-side validation
- **Auto-reply**: Professional auto-reply to customers
- **Admin Notification**: Styled email notifications to admin
- **Error Handling**: Graceful error handling with user feedback

### Email Templates
- **Customer Auto-reply**: Branded, professional response
- **Admin Notification**: Clean, organized contact details
- **HTML Styling**: Inline CSS for maximum email client compatibility

## 🌐 API Endpoints

### Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "service": "Coffee Warehouse",
  "message": "Interested in your services..."
}
```

### Company Information
```
GET /api/info
Response: Company details, services, contact info
```

### Health Check
```
GET /api/health
Response: Server status and uptime
```

## 🚀 Deployment

### Production Checklist
1. **Environment Variables**: Set up production `.env` file
2. **Email Service**: Configure production email credentials
3. **Domain**: Update contact information and branding
4. **SSL**: Ensure HTTPS in production
5. **Performance**: Minify CSS/JS for production

### Deployment Options
- **Heroku**: Easy deployment with git integration
- **Digital Ocean**: VPS with more control
- **Netlify/Vercel**: For static deployment (frontend only)
- **AWS**: Scalable cloud deployment

## 🎯 Business Sections

### Coffee Warehouse Services
- Climate-controlled storage
- Distribution network
- Quality assurance
- Professional service cards with icons

### Construction Materials
- Steel & Metal products
- Concrete & Masonry supplies
- Lumber & Wood materials
- Detailed product listings

### Contact & About
- Company statistics with animated counters
- Professional contact form
- Multiple contact methods
- Company story and values

## 🔒 Security Features

- **Input Validation**: Server-side validation for all form inputs
- **CORS Protection**: Configured CORS for secure API access
- **Error Handling**: Secure error messages without exposing system details
- **Email Sanitization**: Protection against email injection attacks

## 📱 Mobile Features

- **Touch-Friendly**: Large buttons and touch targets
- **Mobile Menu**: Hamburger menu for small screens
- **Responsive Images**: Optimized for mobile loading
- **Swipe Gestures**: Smooth scrolling and interactions

## 🛠 Development Tools

- **Nodemon**: Auto-restart during development
- **Express**: Minimal and flexible Node.js framework
- **Nodemailer**: Reliable email sending
- **CORS**: Cross-origin resource sharing
- **Font Awesome**: Professional icons

## 📞 Support

For questions or customization requests:
- **Email**: [Your contact email]
- **Documentation**: This README file
- **Code Comments**: Comprehensive inline documentation

## 📄 License

This project is licensed under the MIT License - see the package.json file for details.

---

**SupplyMax** - Building projects and brewing success since 2010. 🏗️☕