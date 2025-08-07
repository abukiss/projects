// Language Translation Logic
const translations = {
  en: {
    'nav-home': 'Home',
    'nav-coffee': 'Coffee Warehouse',
    'nav-construction': 'Construction Materials',
    'nav-about': 'About',
    'nav-contact': 'Contact',
    'hero-title': 'Your Premier Supply Partner',
    'hero-description': 'Leading supplier of premium coffee warehouse solutions and high-quality construction materials. Building projects and brewing success since 2010.',
    'btn-coffee': 'Coffee Solutions',
    'btn-construction': 'Construction Materials',
    'btn-brochure': 'See Brochure',
    'coffee-title': 'Coffee Warehouse Solutions',
    'coffee-desc': 'Professional coffee storage and distribution services',
    'service1-title': 'Premium Coffee Storage',
    'service1-desc': 'Climate-controlled storage facilities maintaining optimal conditions for coffee bean preservation.',
    'service2-title': 'Distribution Network',
    'service2-desc': 'Nationwide distribution network ensuring fresh coffee delivery to retailers and cafes.',
    'service3-title': 'Quality Assurance',
    'service3-desc': 'Rigorous quality control processes ensuring only the finest coffee products reach the market.',
    'construction-title': 'Construction Materials',
    'construction-desc': 'High-quality materials for every construction project',
    'about-title': 'About SupplyMax',
    'about-p1': 'For over a decade, SupplyMax has been the trusted partner for businesses seeking reliable supply chain solutions. We specialize in two distinct but complementary sectors: premium coffee warehouse services and comprehensive construction material supply.',
    'about-p2': 'Our commitment to quality, reliability, and customer service has made us the preferred choice for contractors, builders, coffee roasters, and retailers across the region.',
    'stat1': 'Happy Clients',
    'stat2': 'Years Experience',
    'stat3': 'Customer Support',
    'contact-title': 'Get In Touch',
    'contact-desc': 'Ready to start your project? Contact us today for a quote.',
    'address-title': 'Address',
    'phone-title': 'Phone',
    'email-title': 'Email',
    'form-name': 'Your Name',
    'form-email': 'Your Email',
    'form-service': 'Select Service',
    'form-coffee': 'Coffee Warehouse',
    'form-construction': 'Construction Materials',
    'form-both': 'Both Services',
    'form-message': 'Your Message',
    'form-send': 'Send Message',
    'footer-desc': 'Your trusted partner for coffee warehouse solutions and construction materials.',
    'footer-home': 'Home',
    'footer-coffee': 'Coffee Warehouse',
    'footer-construction': 'Construction Materials',
    'footer-about': 'About',
    'footer-contact': 'Contact Info',
    'footer-copyright': 'All rights reserved.'
  },
  am: {
    'nav-home': 'መነሻ',
    'nav-coffee': 'የቡና መጋዛ',
    'nav-construction': 'የህንፃ እቃዎች',
    'nav-about': 'ስለ እኛ',
    'nav-contact': 'አግኙን',
    'hero-title': 'የእርስዎ ዋና አቅራቢ ባለሙያ',
    'hero-description': 'የቡና መጋዛ እና የህንፃ እቃዎች ዋና አቅራቢ። ከ2010 ጀምሮ የህንፃ ፕሮጀክቶችን እና የቡናን ስኬት እንገነባለን።',
    'btn-coffee': 'የቡና መፍትሄዎች',
    'btn-construction': 'የህንፃ እቃዎች',
    'btn-brochure': 'በሩሸር ይመልከቱ',
    'coffee-title': 'የቡና መጋዛ መፍትሄዎች',
    'coffee-desc': 'የቡና ማከማቻ እና ማቅረቢያ አገልግሎቶች',
    'service1-title': 'የቡና ማከማቻ',
    'service1-desc': 'የአየር ንብረት ቁጥጥር ያለው ቤት በቡና አቅራቢ ሁኔታ ይጠብቃል።',
    'service2-title': 'የማቅረቢያ ኔትዎርክ',
    'service2-desc': 'የአጠቃላይ አገልግሎት ኔትዎርክ በሀገር ውስጥ ቡና በቅርብ ይደርሳል።',
    'service3-title': 'የጥራት መደበኛነት',
    'service3-desc': 'የጥራት ቁጥጥር ሂደቶች በጥሩ ቡና ምርቶች ወደ ገበያ እንዲደርሱ ያደርጋሉ።',
    'construction-title': 'የህንፃ እቃዎች',
    'construction-desc': 'ለሁሉም የህንፃ ፕሮጀክቶች የተሻለ እቃዎች',
    'about-title': 'ስለ SupplyMax',
    'about-p1': 'ከ10 ዓመታት በላይ ለንግድ ድርጅቶች የታመነ አቅራቢ ነን። በቡና መጋዛ እና በህንፃ እቃዎች ማቅረብ ላይ ልዩ ልዩ አገልግሎቶች እንሰጣለን።',
    'about-p2': 'በጥራት፣ ታመነኝነት እና የደንበኞች አገልግሎት ላይ የተሰጠ ቁርጠኝነታችን እኛን የተመረጡ አቅራቢዎች አደረገን።',
    'stat1': 'ደስተኛ ደንበኞች',
    'stat2': 'ዓመታት ልምድ',
    'stat3': 'የደንበኞች ድጋፍ',
    'contact-title': 'ያግኙን',
    'contact-desc': 'ፕሮጀክቶን ለመጀመር ዝግጁ ነዎት? ዛሬ ያግኙን።',
    'address-title': 'አድራሻ',
    'phone-title': 'ስልክ',
    'email-title': 'ኢሜይል',
    'form-name': 'ስምዎ',
    'form-email': 'ኢሜይልዎ',
    'form-service': 'አገልግሎት ይምረጡ',
    'form-coffee': 'የቡና መጋዛ',
    'form-construction': 'የህንፃ እቃዎች',
    'form-both': 'ሁለቱም አገልግሎቶች',
    'form-message': 'መልእክትዎ',
    'form-send': 'መልእክት ላክ',
    'footer-desc': 'የቡና መጋዛ እና የህንፃ እቃዎች የታመነ አቅራቢዎች።',
    'footer-home': 'መነሻ',
    'footer-coffee': 'የቡና መጋዛ',
    'footer-construction': 'የህንፃ እቃዎች',
    'footer-about': 'ስለ እኛ',
    'footer-contact': 'የእኛ መረጃ',
    'footer-copyright': 'ሁሉም መብቶች የተጠበቁ ናቸው።'
  }
};

function setLanguage(lang) {
  // Navigation
  document.querySelector('a[href="#home"]').textContent = translations[lang]['nav-home'];
  document.querySelector('a[href="#coffee"]').textContent = translations[lang]['nav-coffee'];
  document.querySelector('a[href="#construction"]').textContent = translations[lang]['nav-construction'];
  document.querySelector('a[href="#about"]').textContent = translations[lang]['nav-about'];
  document.querySelector('a[href="#contact"]').textContent = translations[lang]['nav-contact'];
  // Hero
  document.querySelector('.hero-title').textContent = translations[lang]['hero-title'];
  document.querySelector('.hero-description').textContent = translations[lang]['hero-description'];
  document.querySelector('.btn-primary').textContent = translations[lang]['btn-coffee'];
  document.querySelector('.btn-secondary').textContent = translations[lang]['btn-construction'];
  document.querySelector('.btn-brochure').textContent = translations[lang]['btn-brochure'];
  // Coffee Section
  document.querySelector('#coffee .section-title').textContent = translations[lang]['coffee-title'];
  document.querySelector('#coffee .section-description').textContent = translations[lang]['coffee-desc'];
  document.querySelectorAll('.service-card')[0].querySelector('h3').textContent = translations[lang]['service1-title'];
  document.querySelectorAll('.service-card')[0].querySelector('p').textContent = translations[lang]['service1-desc'];
  document.querySelectorAll('.service-card')[1].querySelector('h3').textContent = translations[lang]['service2-title'];
  document.querySelectorAll('.service-card')[1].querySelector('p').textContent = translations[lang]['service2-desc'];
  document.querySelectorAll('.service-card')[2].querySelector('h3').textContent = translations[lang]['service3-title'];
  document.querySelectorAll('.service-card')[2].querySelector('p').textContent = translations[lang]['service3-desc'];
  // Construction Section
  document.querySelector('#construction .section-title').textContent = translations[lang]['construction-title'];
  document.querySelector('#construction .section-description').textContent = translations[lang]['construction-desc'];
  // About Section
  document.querySelector('#about .section-title').textContent = translations[lang]['about-title'];
  document.querySelectorAll('#about .about-text p')[0].textContent = translations[lang]['about-p1'];
  document.querySelectorAll('#about .about-text p')[1].textContent = translations[lang]['about-p2'];
  document.querySelectorAll('#about .stat')[0].querySelector('p').textContent = translations[lang]['stat1'];
  document.querySelectorAll('#about .stat')[1].querySelector('p').textContent = translations[lang]['stat2'];
  document.querySelectorAll('#about .stat')[2].querySelector('p').textContent = translations[lang]['stat3'];
  // Contact Section
  document.querySelector('#contact .section-title').textContent = translations[lang]['contact-title'];
  document.querySelector('#contact .section-description').textContent = translations[lang]['contact-desc'];
  document.querySelectorAll('.contact-details h3')[0].textContent = translations[lang]['address-title'];
  document.querySelectorAll('.contact-details h3')[1].textContent = translations[lang]['phone-title'];
  document.querySelectorAll('.contact-details h3')[2].textContent = translations[lang]['email-title'];
  // Form
  document.getElementById('name').placeholder = translations[lang]['form-name'];
  document.getElementById('email').placeholder = translations[lang]['form-email'];
  document.getElementById('service').options[0].text = translations[lang]['form-service'];
  document.getElementById('service').options[1].text = translations[lang]['form-coffee'];
  document.getElementById('service').options[2].text = translations[lang]['form-construction'];
  document.getElementById('service').options[3].text = translations[lang]['form-both'];
  document.getElementById('message').placeholder = translations[lang]['form-message'];
  document.querySelector('button[type="submit"]').textContent = translations[lang]['form-send'];
  // Footer
  document.querySelector('.footer-section p').textContent = translations[lang]['footer-desc'];
  document.querySelectorAll('.footer-section ul li a')[0].textContent = translations[lang]['footer-home'];
  document.querySelectorAll('.footer-section ul li a')[1].textContent = translations[lang]['footer-coffee'];
  document.querySelectorAll('.footer-section ul li a')[2].textContent = translations[lang]['footer-construction'];
  document.querySelectorAll('.footer-section ul li a')[3].textContent = translations[lang]['footer-about'];
  document.querySelectorAll('.footer-section h4')[1].textContent = translations[lang]['footer-contact'];
  document.querySelector('.footer-bottom p').innerHTML = `&copy; 2024 Gujji Coffe & Co.Ma Supplies ${translations[lang]['footer-copyright']}`;
}

document.addEventListener('DOMContentLoaded', function() {
  // Only use the top-right language switcher
  const enBtn = document.getElementById('en-btn');
  const amBtn = document.getElementById('am-btn');
  if (enBtn && amBtn) {
    enBtn.addEventListener('click', function() {
      setLanguage('en');
      enBtn.classList.add('active');
      amBtn.classList.remove('active');
    });
    amBtn.addEventListener('click', function() {
      setLanguage('am');
      amBtn.classList.add('active');
      enBtn.classList.remove('active');
    });
  }
  // Set default language
  setLanguage('en');
});
// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .material-card, .stat, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Form submission handling
const contactForm = document.getElementById('contactForm');
const formMessages = document.createElement('div');
formMessages.className = 'form-messages';
contactForm.appendChild(formMessages);

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const formObject = Object.fromEntries(formData);
    
    // Add loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    contactForm.classList.add('loading');
    
    try {
        // Simulate API call (replace with actual backend endpoint)
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formObject)
        });
        
        if (response.ok) {
            showMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
            contactForm.reset();
        } else {
            throw new Error('Failed to send message');
        }
    } catch (error) {
        console.log('Form submission (demo mode):', formObject);
        // For demo purposes, show success message
        showMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    } finally {
        // Remove loading state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.classList.remove('loading');
    }
});

function showMessage(message, type) {
    formMessages.innerHTML = `
        <div class="alert alert-${type}" style="
            padding: 15px;
            margin: 20px 0;
            border-radius: 10px;
            background-color: ${type === 'success' ? '#d4edda' : '#f8d7da'};
            color: ${type === 'success' ? '#155724' : '#721c24'};
            border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
        ">
            ${message}
        </div>
    `;
    
    // Auto-hide message after 5 seconds
    setTimeout(() => {
        formMessages.innerHTML = '';
    }, 5000);
}

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start) + '+';
        
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3');
            stats.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation for page load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate elements on page load
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateX(-50px)';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateX(0)';
        }, 100);
    }
    
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateX(50px)';
        setTimeout(() => {
            heroImage.style.transition = 'opacity 1s ease, transform 1s ease';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateX(0)';
        }, 300);
    }
});

// Hover effects for cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.service-card, .material-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

const translations = {
  am: {
    'nav-home': 'መነሻ',
    'nav-coffee': 'የቡና መጋዛ',
    // ...add all translations
  },
  en: {
    'nav-home': 'Home',
    'nav-coffee': 'Coffee Warehouse',
    // ...add all English texts
  }
};

function setLanguage(lang) {
  Object.keys(translations[lang]).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = translations[lang][id];
  });
}

document.getElementById('en-btn').onclick = () => setLanguage('en');
document.getElementById('am-btn').onclick = () => setLanguage('am');