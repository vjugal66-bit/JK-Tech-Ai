import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Stethoscope, Utensils, Construction, Truck, ShoppingBag, Globe, ArrowRight } from 'lucide-react';
import styles from './ServicesPage.module.css';

const industryServices = [
  {
    category: 'Healthcare',
    title: 'Precision for Doctors',
    desc: 'Bespoke patient management systems, HIPAA-compliant booking portals, and secure diagnostic dashboards built with React and Next.js.',
    icon: <Stethoscope size={40} />,
    color: 'from-[#00ff88] to-[#00d4ff]'
  },
  {
    category: 'Logistics',
    title: 'Courier Booking-to-Delivery',
    desc: 'Complete logistics ecosystem featuring end-to-end booking, real-time driver dashboards, automated tracking updates, and a dedicated customer tracking portal.',
    icon: <Truck size={40} />,
    color: 'from-[#ff0080] to-[#7000ff]'
  },
  {
    category: 'Hospitality',
    title: 'Digital QR Menu Maker',
    desc: 'A powerful SaaS platform allowing restaurants to instantly generate dynamic, digital QR menus. Streamline your dining experience with instant updates and seamless mobile viewing.',
    icon: <Utensils size={40} />,
    color: 'from-[#00d4ff] to-[#7000ff]'
  },
  {
    category: 'Retail',
    title: 'Enterprise E-Commerce',
    desc: 'Conversion-optimized storefronts using Next.js for SSR, integrated payment gateways, and custom warehouse management integrations.',
    icon: <ShoppingBag size={40} />,
    color: 'from-[#9eff00] to-[#00ff88]'
  },
  {
    category: 'Innovation',
    title: 'Custom Motion Solutions',
    desc: 'Premium React.js and Next.js websites featuring high-end interactive motion, advanced animations, and industry-leading responsiveness.',
    icon: <Globe size={40} />,
    color: 'from-[#00ffc2] to-[#0154ff]'
  }
];

const ServicesPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.page}
    >
      <Helmet>
        <title>Services | JK Tech AI - Custom Web & AI Solutions India</title>
        <meta name="description" content="Explore our premium digital services in Rajasthan. Custom full-stack development, logistics systems, and AI-driven business solutions." />
      </Helmet>
      <div className="container">
        <header className={styles.header}>
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={styles.label}
          >
            Specialized Industry Solutions
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            ENGINEERING SUCCESS FOR <br />
            <span className="text-gradient">EVERY BUSINESS NICHE</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={styles.desc}
          >
            We don't just build websites; we create industry-specific digital infrastructure 
            optimized for conversion, speed, and premium user engagement.
          </motion.p>
        </header>

        <div className={styles.grid}>
          {industryServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={styles.card}
            >
              <div className={`absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br ${service.color} opacity-5 blur-[100px]`} />
              <div className={styles.iconContainer}>
                {service.icon}
              </div>
              <span className={styles.categoryLabel}>{service.category}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              <button className={styles.cardAction}>
                Get Started <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ServicesPage;
