import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.about": "About",
      "nav.contact": "Contact",
      
      // Hero Section
      "hero.title": "Omega Electromechanical Engineering PLC",
      "hero.subtitle": "Professional Engineering Solutions in Hawassa",
      "hero.description": "Leading provider of consultancy, training services, electromechanical work, and material supply. Located in Hawassa, in front of the main campus.",
      "hero.cta.primary": "Get Started",
      "hero.cta.secondary": "Learn More",
      
      // Services
      "services.title": "Our Services",
      "services.subtitle": "Comprehensive engineering solutions for your needs",
      "services.consultancy.title": "Engineering Consultancy",
      "services.consultancy.description": "Expert consulting services for electrical and mechanical engineering projects with innovative solutions.",
      "services.training.title": "Professional Training",
      "services.training.description": "Comprehensive training programs for electrical and mechanical engineering skills development.",
      "services.electromechanical.title": "Electromechanical Work",
      "services.electromechanical.description": "Professional installation, maintenance, and repair of electromechanical systems and equipment.",
      "services.supply.title": "Material Supply",
      "services.supply.description": "Quality electrical and mechanical materials, components, and equipment supply for various projects.",
      "services.followUp": "Learn More",
      
      // About
      "about.title": "About Omega Electromechanical",
      "about.subtitle": "Excellence in Engineering Solutions",
      "about.description": "Omega Electromechanical Engineering PLC is a leading engineering company based in Hawassa, Ethiopia. We specialize in providing comprehensive electromechanical engineering solutions including consultancy services, professional training, hands-on electromechanical work, and quality material supply.",
      "about.mission.title": "Our Mission",
      "about.mission.description": "To deliver exceptional engineering solutions that drive innovation and support the development of Ethiopia's infrastructure through quality services and professional expertise.",
      "about.vision.title": "Our Vision",
      "about.vision.description": "To be the premier electromechanical engineering company in Ethiopia, recognized for excellence, innovation, and commitment to sustainable development.",
      
      // Contact
      "contact.title": "Contact Us",
      "contact.subtitle": "Get in touch with our expert team",
      "contact.location": "Location",
      "contact.address": "Hawassa, In front of main campus",
      "contact.phone": "Phone",
      "contact.email": "Email",
      "contact.form.name": "Full Name",
      "contact.form.email": "Email Address",
      "contact.form.phone": "Phone Number",
      "contact.form.service": "Service Interest",
      "contact.form.message": "Message",
      "contact.form.submit": "Send Message",
      "contact.form.success": "Thank you! Your message has been sent successfully.",
      "contact.form.error": "Sorry, there was an error sending your message. Please try again.",
      
      // Footer
      "footer.description": "Professional electromechanical engineering services in Hawassa, Ethiopia.",
      "footer.quicklinks": "Quick Links",
      "footer.services.title": "Services",
      "footer.contact.title": "Contact Info",
      "footer.rights": "All rights reserved.",
      
      // Language
      "language.switch": "አማርኛ"
    }
  },
  am: {
    translation: {
      // Navigation
      "nav.home": "መነሻ",
      "nav.services": "አገልግሎቶች",
      "nav.about": "ስለ እኛ",
      "nav.contact": "ያግኙን",
      
      // Hero Section
      "hero.title": "ኦሜጋ ኤሌክትሮሜካኒካል ኢንጂኒሪንግ ኃ/የተ/ግ/ማ",
      "hero.subtitle": "በሐዋሳ ባለሙያ የምህንድስና አገልግሎቶች",
      "hero.description": "የምክርና አገልግሎት፣ የስልጠና አገልግሎቶች፣ የኤሌክትሮሜካኒካል ስራዎች እና የቁሳቁስ አቅርቦት ዋነኛ አቅራቢ። በሐዋሳ ዋና ካምፓስ ፊት ለፊት የሚገኝ።",
      "hero.cta.primary": "ይጀምሩ",
      "hero.cta.secondary": "የበለጠ ይወቁ",
      
      // Services
      "services.title": "አገልግሎቶቻችን",
      "services.subtitle": "ለፍላጎትዎ ሁሉንም ያካተተ የምህንድስና መፍትሄዎች",
      "services.consultancy.title": "የምህንድስና ምክር አገልግሎት",
      "services.consultancy.description": "ለኤሌክትሪካል እና ሜካኒካል ምህንድስና ፕሮጀክቶች ከተለዋዋጭ መፍትሄዎች ጋር የባለሙያ ማማከር አገልግሎት።",
      "services.training.title": "ሙያዊ ስልጠና",
      "services.training.description": "ለኤሌክትሪካል እና ሜካኒካል ምህንድስና ክህሎት ማሳደግ ሁሉንም ያካተተ የስልጠና ፕሮግራሞች።",
      "services.electromechanical.title": "ኤሌክትሮሜካኒካል ስራዎች",
      "services.electromechanical.description": "የኤሌክትሮሜካኒካል ሲስተሞች እና መሳሪያዎች ሙያዊ መጫን፣ ጥገና እና መጠገን አገልግሎት።",
      "services.supply.title": "የቁሳቁስ አቅርቦት",
      "services.supply.description": "ለተለያዩ ፕሮጀክቶች ጥራት ያላቸው የኤሌክትሪካል እና ሜካኒካል ቁሳቁሶች፣ አካላት እና መሳሪያዎች አቅርቦት።",
      "services.followUp": "የበለጠ ይወቁ",
      
      // About
      "about.title": "ስለ ኦሜጋ ኤሌክትሮሜካኒካል",
      "about.subtitle": "በምህንድስና መፍትሄዎች ላይ ትምህርት",
      "about.description": "ኦሜጋ ኤሌክትሮሜካኒካል ኢንጂኒሪንግ ኃ/የተ/ግ/ማ በሐዋሳ ኢትዮጵያ የሚገኝ ዋና የምህንድስና ኩባንያ ነው። የምክርና አገልግሎቶች፣ ሙያዊ ስልጠና፣ የኤሌክትሮሜካኒካል ስራዎች እና ጥራት ያለው የቁሳቁስ አቅርቦትን ጨምሮ ሁሉንም ያካተተ የኤሌክትሮሜካኒካል ምህንድስና መፍትሄዎችን በመስጠት ላይ እንዓመጣለን።",
      "about.mission.title": "ተልእኮአችን",
      "about.mission.description": "በጥራት አገልግሎቶች እና ሙያዊ እውቀት ኢኖቬሽንን የሚያሳድግ እና የኢትዮጵያን የመሠረተ ልማት ዕድገት የሚደግፍ ልዩ የምህንድስና መፍትሄዎችን ማቅረብ።",
      "about.vision.title": "ራዕያችን",
      "about.vision.description": "በኢትዮጵያ ውስጥ ባለ ትምህርት፣ ኢኖቬሽን እና ለዘላቂ ዕድገት ባለ ባለ ቁርጠኝነት የሚታወቅ ዋና የኤሌክትሮሜካኒካል ምህንድስና ኩባንያ መሆን።",
      
      // Contact
      "contact.title": "ያግኙን",
      "contact.subtitle": "ከባለሙያ ቡድናችን ጋር ያገናኙ",
      "contact.location": "አድራሻ",
      "contact.address": "ሐዋሳ፣ ዋና ካምፓስ ፊት ለፊት",
      "contact.phone": "ስልክ",
      "contact.email": "ኢሜይል",
      "contact.form.name": "ሙሉ ስም",
      "contact.form.email": "ኢሜይል አድራሻ",
      "contact.form.phone": "ስልክ ቁጥር",
      "contact.form.service": "የአገልግሎት ፍላጎት",
      "contact.form.message": "መልእክት",
      "contact.form.submit": "መልእክት ላክ",
      "contact.form.success": "አመሰግናለሁ! መልእክትዎ በተሳካ ሁኔታ ተልኳል።",
      "contact.form.error": "ይቅርታ፣ መልእክትዎን በመላክ ላይ ስህተት ተፈጽሟል። እባክዎ እንደገና ይሞክሩ።",
      
      // Footer
      "footer.description": "በሐዋሳ፣ ኢትዮጵያ ሙያዊ የኤሌክትሮሜካኒካል ምህንድስና አገልግሎቶች።",
      "footer.quicklinks": "ፈጣን አገናኞች",
      "footer.services.title": "አገልግሎቶች",
      "footer.contact.title": "የመገኛ መረጃ",
      "footer.rights": "ሁሉም መብቶች የተጠበቁ ናቸው።",
      
      // Language
      "language.switch": "English"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;