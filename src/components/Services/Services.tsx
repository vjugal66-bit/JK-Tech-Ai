import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Globe, Shield, Smartphone, Zap, Coffee } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    title: 'Architectures',
    desc: 'High-fidelity Full Stack architectures designed for scalability and production performance.',
    icon: <Globe size={28} />,
    large: true,
    tag: 'Primary'
  },
  {
    title: 'E-Mobility',
    desc: 'Hyper-optimized mobile experiences.',
    icon: <Smartphone size={28} />,
    large: false,
    tag: 'Responsive'
  },
  {
    title: 'Sec-Ops',
    desc: 'Enterprise-grade security auditing.',
    icon: <Shield size={28} />,
    large: false,
    tag: 'Robust'
  },
  {
    title: 'Menu Maker',
    desc: 'The industry-standard QR menu ecosystem.',
    icon: <Coffee size={28} />,
    large: true,
    tag: 'SaaS'
  }
];

const Services = () => {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Our Expertise</span>
          <h2 className={styles.title}>
            Bespoke Digital <br /> 
            <span className="text-gradient">Engineering</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`${styles.card} ${service.large ? styles.cardLarge : ''}`}
            >
              <div className={styles.tag}>{service.tag}</div>
              <div className={styles.icon}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
