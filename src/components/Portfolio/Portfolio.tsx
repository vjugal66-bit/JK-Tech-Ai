import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Portfolio.module.css';

const projects = [
  {
    slug: 'crown-courier',
    title: 'CrownCourier',
    category: 'Courier & Logistics Website',
    image: '/Assets/Projects/crown.png'
  },
  {
    slug: 'pqrg-menu-maker',
    title: 'Digital QR For Restrodent Menu',
    category: 'Restaurant / Digital Solution',
    image: '/Assets/Projects/cafe.png'
  },
  {
    slug: 'nexus-security',
    title: 'Nexus Security Suite',
    category: 'Cyber / Infrastructure',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    slug: 'eng-hub',
    title: 'Global Engineering Hub',
    category: 'Technical / Architecture',
    image: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=1200'
  }
];

const Portfolio = () => {
  return (
    <section id="projects" className={styles.portfolio}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.label}>Selected Works</span>
            <h2 className={styles.title}>The Digital <br /> <span className="text-gradient">Artifacts</span></h2>
          </div>
          <p className={styles.desc}>
            A curated selection of high-fidelity platforms engineered for performance and impact.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={styles.item}
            >
              <Link to={`/projects/${project.slug}`} className={styles.link}>
                <div className={styles.imageWrapper}>
                  <img src={project.image} alt={project.title} className={styles.image} />
                  <div className={styles.overlay}>
                    <div className={styles.arrow}>
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
                <div className={styles.info}>
                  <div>
                    <h3 className={styles.itemTitle}>{project.title}</h3>
                    <span className={styles.category}>{project.category}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
