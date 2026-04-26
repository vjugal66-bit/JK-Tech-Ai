import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  const titleWords = ["Legacy", "of", "Logic,"];
  const titleWords2 = ["Driven", "by", "AI."];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const item = {
    hidden: { y: 100, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgElements}>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`${styles.orb} ${styles.orbPrimary}`} 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className={`${styles.orb} ${styles.orbSecondary}`} 
        />
      </div>

      <div className="container">
        <div className={styles.content}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.badge}
          >
            <div className={styles.badgeIcon} />
            <span className={styles.badgeText}>Boutique Full-Stack Lab</span>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className={styles.title}
          >
            <div style={{ overflow: 'hidden' }}>
              <motion.span variants={item} style={{ display: 'inline-block', marginRight: '20px' }}>LEGACY</motion.span>
              <motion.span variants={item} style={{ display: 'inline-block', marginRight: '20px' }}>OF</motion.span>
              <motion.span variants={item} className="text-gradient">LOGIC,</motion.span>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.span variants={item} style={{ display: 'inline-block', marginRight: '20px' }}>DRIVEN</motion.span>
              <motion.span variants={item} style={{ display: 'inline-block', marginRight: '20px' }}>BY</motion.span>
              <motion.span variants={item} className="text-gradient">AI.</motion.span>
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className={styles.description}
          >
            Empowering the digital frontier with high-fidelity architectures. 
            JK Tech AI specializes in custom Full Stack engineering and 
            distributed AI systems for the modern web.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className={styles.actions}
          >
            <Link to="/contact" className={styles.btnPrimary}>
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link to="/projects" className={styles.btnSecondary}>
              Explore Works
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
