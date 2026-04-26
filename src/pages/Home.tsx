import React from 'react';
import Hero from '../components/Hero/Hero';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MessageSquare, Phone, Globe, Shield, Code, ArrowRight, Zap, Star } from 'lucide-react';
import styles from '../styles/HomePreview.module.css';
import { Link } from 'react-router-dom';

import Methodology from '../components/Methodology/Methodology';

const industries = [
  "Healthcare", "Engineering", "Courier Agency", "E-Commerce", "Doctors",
  "Healthcare", "Engineering", "Courier Agency", "E-Commerce", "Doctors"
];

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Helmet>
        <title>JK Tech AI | Digital Solutions & AI Engineering India</title>
        <meta name="description" content="JK Tech AI is a premier digital agency in Rajasthan, India. Specializing in high-fidelity full-stack web development, logistics systems, and custom AI engineering." />
        <meta name="keywords" content="Web Development Rajasthan, AI Solutions India, Custom Web Apps, Jugal Verma, JK Tech AI" />
      </Helmet>
      <Hero />

      {/* Industry Trust Bar */}
      <div className={styles.trustBar}>
        <div className={styles.marquee}>
          {industries.map((name, i) => (
            <div key={i} className={styles.industryItem}>
              <Globe size={20} className="text-primary" />
              {name}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Metric Highlights */}
        <section className={styles.section}>
          <div className="text-center mb-20">
            <span className={styles.subtitle}>Our Impact</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">Engineering Your <br /> <span className="text-gradient">Vision into Reality</span></h2>
          </div>
          
          <div className={styles.metricGrid}>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className={styles.metricCard}
            >
              <span className={styles.metricValue}>50+</span>
              <span className={styles.metricLabel}>Custom Solutions Delivered</span>
            </motion.div>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={styles.metricCard}
            >
              <span className={styles.metricValue}>100%</span>
              <span className={styles.metricLabel}>Client Satisfaction</span>
            </motion.div>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={styles.metricCard}
            >
              <span className={styles.metricValue}>MCA</span>
              <span className={styles.metricLabel}>Professional Standards</span>
            </motion.div>
          </div>
        </section>

        {/* Engineering Roadmap Section */}
        <Methodology />

        {/* Feature Teasers */}
        <section className="py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-12 glass-morphism rounded-[3rem] relative overflow-hidden group">
              <Star className="absolute -top-10 -right-10 text-primary/10 w-48 h-48 group-hover:text-primary/20 transition-colors" />
              <h3 className="text-4xl font-black uppercase mb-6">Expertise</h3>
              <p className="text-zinc-500 mb-10 font-medium">Bespoke architectures for healthcare, logistics, and high-end engineering platforms.</p>
              <Link to="/services" className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary hover:gap-6 transition-all">
                Explore Services <ArrowRight size={16} />
              </Link>
            </div>
            <div className="p-12 glass-morphism rounded-[3rem] relative overflow-hidden group">
              <Zap className="absolute -top-10 -right-10 text-secondary/10 w-48 h-48 group-hover:text-secondary/20 transition-colors" />
              <h3 className="text-4xl font-black uppercase mb-6">The Lab</h3>
              <p className="text-zinc-500 mb-10 font-medium">Browse our digital artifacts and high-performance industry solutions.</p>
              <Link to="/projects" className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-secondary hover:gap-6 transition-all">
                View Artifacts <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Conversion CTA */}
        <section className={styles.section}>
          <div className={styles.ctaSection}>
            <h2 className={styles.ctaTitle}>READY TO GO <span className="text-gradient">LIVE?</span></h2>
            <p className="text-zinc-500 text-xl max-w-2xl mx-auto mb-12 font-medium">
              We provide clean, professional, and scalable code built for a long digital life. 
              Let's build your custom solution today.
            </p>
            <div className={styles.ctaActions}>
              <a href="https://wa.me/919983640037" className={styles.whatsAppBtn}>
                <MessageSquare size={20} /> WhatsApp
              </a>
              <a href="tel:+919983640037" className={styles.callBtn}>
                <Phone size={20} /> Click to Call
              </a>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default Home;
