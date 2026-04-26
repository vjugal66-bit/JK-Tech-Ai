import React from 'react';
import { motion } from 'framer-motion';
import { Search, Layout, Code, Rocket, TrendingUp } from 'lucide-react';
import styles from './Methodology.module.css';

const phases = [
  {
    icon: <Search size={32} />,
    title: "Discovery",
    desc: "We dive deep into your industry ecosystem, identifying technical bottlenecks and high-value opportunities for automation and growth.",
    number: "01"
  },
  {
    icon: <Layout size={32} />,
    title: "Architecture",
    desc: "Crafting the blueprint of your digital asset. We design scalable systems and high-fidelity interfaces that prioritize user flow and logic.",
    number: "02"
  },
  {
    icon: <Code size={32} />,
    title: "Engineering",
    desc: "The build phase. Our engineers implement clean, performant code using industry-standard frameworks, ensuring stability and speed.",
    number: "03"
  },
  {
    icon: <Rocket size={32} />,
    title: "Deployment",
    desc: "Rigorous testing precedes the final launch. We provide strategic deployment to ensure a frictionless transition to production environment.",
    number: "04"
  },
  {
    icon: <TrendingUp size={32} />,
    title: "Optimization",
    desc: "Post-launch performance monitoring, data-driven refinements, and infrastructure scaling to meet growing global demand.",
    number: "05"
  }
];

const Methodology = () => {
  return (
    <section className={styles.section} id="methodology">
      <div className={styles.titleWrapper}>
        <span className={styles.subtitle}>Our Methodology</span>
        <h2 className={styles.title}>Engineering <span className="text-gradient">The Future</span></h2>
      </div>

      <div className={styles.roadmapContainer}>
        <div className={styles.line}></div>
        
        {phases.map((phase, index) => (
          <motion.div 
            key={index}
            className={styles.phase}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className={styles.iconWrapper}>
              <div className={styles.icon}>
                {phase.icon}
              </div>
            </div>
            
            <div className={styles.content}>
              <span className={styles.phaseNumber}>{phase.number}</span>
              <h3 className={styles.pointTitle}>{phase.title}</h3>
              <p className={styles.description}>{phase.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Methodology;
