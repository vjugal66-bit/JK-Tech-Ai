import React from 'react';
import { motion } from 'framer-motion';
import styles from './LoadingScreen.module.css';

const LoadingScreen = () => {
  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        {/* Animated Logo Container */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={styles.logoWrapper}
        >
          <img src="/Assets/Logos/JK_Short_logo_.jpeg" alt="JK" className={styles.logo} />
        </motion.div>

        {/* Pulsing Ring Animation */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={styles.pulseRing}
        />

        {/* Text Loading State */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={styles.text}
        >
          <span className={styles.gradientText}>NEURAL LOADING...</span>
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingScreen;
