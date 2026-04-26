import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Target, Cpu, Zap, Award, Coffee, Code } from 'lucide-react';
import styles from './AboutPage.module.css';

const AboutPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.page}
    >
      <Helmet>
        <title>About | Jugal Verma - Founder & Digital Architect</title>
        <meta name="description" content="Meet Jugal Verma, the founder of JK Tech AI. A professional digital solutions architect based in Rajasthan, dedicated to transforming big visions into high-fidelity code." />
      </Helmet>
      <div className="container">
        {/* Intro Section */}
        <section className={styles.hero}>
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={styles.imageContainer}
          >
            <img src="/Assets/Images/Jugal Verma.png" alt="Jugal Verma" className={styles.image} />
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.label}>Founder & Architect</span>
            <h1 className={styles.title}>JUGAL <br /> <span className="text-gradient">VERMA</span></h1>
            <p className={styles.bio}>
              I am a professional digital solutions architect dedicated to translating 
              complex ideas into high-fidelity web experiences. My mission is to 
              empower visionaries with the technical infrastructure they need to 
              dominate the digital world.
            </p>
            <div className="flex gap-4">
              <div className="p-4 glass-morphism rounded-2xl text-center">
                <span className="block text-2xl font-black text-primary">50+</span>
                <span className="text-[10px] grayscale uppercase tracking-widest font-black">Projects</span>
              </div>
              <div className="p-4 glass-morphism rounded-2xl text-center">
                <span className="block text-2xl font-black text-secondary">100%</span>
                <span className="text-[10px] grayscale uppercase tracking-widest font-black">Success</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Values Grid */}
        <div className={styles.grid}>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className={styles.card}
          >
            <div className={styles.cardIcon}><Target size={28} /></div>
            <h3 className={styles.cardTitle}>Vision First</h3>
            <p className={styles.cardDesc}>
              We start with your core idea and build the logic upwards, ensuring 
              the final product is a perfect reflection of your business goals.
            </p>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={styles.card}
          >
            <div className={styles.cardIcon}><Code size={28} /></div>
            <h3 className={styles.cardTitle}>Clean Code</h3>
            <p className={styles.cardDesc}>
              Using industry-standard React and Next.js patterns to ensure your 
              digital assets are scalable, maintainable, and production-ready.
            </p>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={styles.card}
          >
            <div className={styles.cardIcon}><Zap size={28} /></div>
            <h3 className={styles.cardTitle}>High Motion</h3>
            <p className={styles.cardDesc}>
              We specialize in interactive motion and animations that create 
              an immersive user experience, making your brand truly unforgettable.
            </p>
          </motion.div>
        </div>

        {/* Quote Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={styles.quoteSection}
        >
          <p className={styles.quote}>
            "Digital transformation is not just about moving online; 
            it's about engineering a legacy of logic in a fast-paced world."
          </p>
          <span className={styles.author}>— Jugal Verma</span>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default AboutPage;
