import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Lightbulb, GraduationCap, Wrench, Package } from 'lucide-react'
import servicesData from './servicesData'

const Services = () => {
  const { t } = useTranslation()
  const [openService, setOpenService] = useState(null);

  // Add icons to the service data
  const services = servicesData.map(service => {
    let icon;
    switch (service.id) {
      case 'consultancy':
        icon = Lightbulb;
        break;
      case 'training':
        icon = GraduationCap;
        break;
      case 'electromechanical':
        icon = Wrench;
        break;
      case 'supply':
        icon = Package;
        break;
      default:
        icon = Lightbulb;
    }
    return {
      ...service,
      icon
    };
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              {t('services.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className={`relative ${service.bgColor} rounded-2xl p-8 h-full border border-gray-100 group-hover:border-gray-200 transition-all duration-300`}>
                {/* Icon */}
                <div className={`w-16 h-16 ${service.iconBg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon size={32} className={`bg-gradient-to-r ${service.color} bg-clip-text text-transparent`} />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                    {t(service.titleKey)}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {t(service.descriptionKey)}
                  </p>

                  {/* Only one Learn More button, shows details */}
                  <button
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300"
                    onClick={() => setOpenService(openService === service.id ? null : service.id)}
                    type="button"
                  >
                    Learn more
                  </button>

                  {/* Additional Service Details (shown when Learn more is clicked) */}
                  {openService === service.id && (
                    <div className="mt-2 p-4 border rounded bg-gray-50">
                      <p>{service.details?.info}</p>
                      <ul>
                        {service.details?.features?.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                      <button
                        className="mt-2 text-sm text-red-500"
                        onClick={() => setOpenService(null)}
                        type="button"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>

                {/* Remove Follow-up Button and Arrow */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.getElementById('contact')
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="btn-primary"
          >
            Get Professional Service
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Services