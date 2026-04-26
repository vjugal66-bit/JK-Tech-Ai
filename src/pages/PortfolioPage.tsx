import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Portfolio from '../components/Portfolio/Portfolio';
import styles from './PortfolioPage.module.css';

const PortfolioPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.page}
    >
      <Helmet>
        <title>Works | Digital Artifacts & Case Studies</title>
        <meta name="description" content="Explore the JK Tech AI project gallery. High-fidelity web solutions for logistics, restaurants, and medical engineering in India." />
      </Helmet>
      <div className="container">
        <header className={styles.header}>
          <span className={styles.label}>Selected Works</span>
          <h1 className={styles.title}>PROJECT <span className="text-gradient">GALLERY</span></h1>
          <p className={styles.desc}>A comprehensive showcase of our high-fidelity digital artifacts.</p>
        </header>
      </div>
      <Portfolio />
    </motion.div>
  );
};

export default PortfolioPage;
