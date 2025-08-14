# Omega Electromechanical Engineering PLC Website

A modern, full-stack website for Omega Electromechanical Engineering PLC featuring bilingual support (English/Amharic), responsive design, and professional service offerings.

## 🚀 Features

- **Bilingual Support**: Full English and Amharic language support
- **Modern Design**: Glass morphism effects, smooth animations, and responsive layout
- **Professional Services**: Consultancy, training, electromechanical work, and material supply
- **Contact Form**: Integrated contact form with backend API
- **Performance Optimized**: Fast loading with modern web technologies

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for modern styling
- **Framer Motion** for smooth animations
- **React i18next** for internationalization
- **Lucide React** for beautiful icons

### Backend
- **Express.js** server
- **Nodemailer** for email handling
- **Rate limiting** for security
- **CORS & Helmet** for security

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd omega-electromechanical-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Development Mode**
   ```bash
   npm run dev
   ```
   This starts both the React development server (port 3000) and Express backend (port 5000).

## 🏗 Build & Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🌐 Services Offered

### Engineering Consultancy
Expert consulting services for electrical and mechanical engineering projects with innovative solutions.

### Professional Training
Comprehensive training programs for electrical and mechanical engineering skills development.

### Electromechanical Work
Professional installation, maintenance, and repair of electromechanical systems and equipment.

### Material Supply
Quality electrical and mechanical materials, components, and equipment supply for various projects.

## 📍 Location

**Hawassa, Ethiopia**  
In front of the main campus

## 🔧 Configuration

### Email Setup
Configure your SMTP settings in the `.env` file:

```env
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-password
FROM_EMAIL=noreply@omegaelectromech.com
TO_EMAIL=info@omegaelectromech.com
```

### Language Support
The website supports both English and Amharic. Language files are located in `src/i18n.js`.

## 🎨 Design Features

- **Glass Morphism**: Modern glass-effect cards and components
- **Smooth Animations**: Framer Motion animations throughout
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Typography**: Inter font family for clean readability
- **Color Palette**: Professional blue primary colors with carefully chosen accents

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential. All rights reserved by Omega Electromechanical Engineering PLC.

## 📞 Contact

**Omega Electromechanical Engineering PLC**
- 📍 Location: Hawassa, In front of main campus
- 📧 Email: info@omegaelectromech.com
- 📱 Phone: +251-46-220-XXXX

---

Built with ❤️ for professional engineering services in Ethiopia.