import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { projectsData } from '../data/projectsData';
import { ArrowLeft, CheckCircle2, Cpu, Zap, Target, ArrowRight } from 'lucide-react';
import styles from './ProjectDetailPage.module.css';

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-primary font-black uppercase tracking-widest">Back to Gallery</Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.page}
    >
      <Helmet>
        <title>{project.title} | Case Study - JK Tech AI</title>
        <meta name="description" content={`Technical deep-dive into the ${project.title} project. Explore how JK Tech AI engineered a ${project.category} solution to solve complex business challenges.`} />
        <meta name="keywords" content={`${project.title}, ${project.category}, Web Architecture, Custom Software India`} />
      </Helmet>
      <div className="container">
        {/* Navigation */}
        <Link to="/projects" className={styles.backLink}>
          <ArrowLeft size={18} /> Back to Gallery
        </Link>

        {/* Hero */}
        <header className={styles.header}>
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={styles.category}
          >
            {project.category}
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className={styles.title}
          >
            {project.title.split(' ').map((word, i) => (
              <span key={i} className={i % 2 !== 0 ? 'text-gradient' : ''}>{word} </span>
            ))}
          </motion.h1>
        </header>

        {/* Hero Image */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={styles.heroImage}
        >
          <img src={project.image} alt={project.title} />
        </motion.div>

        {/* stats */}
        <div className={styles.statsGrid}>
          {project.stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className={styles.content}>
          <div className={styles.mainInfo}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>The Vision</h2>
              <p className={styles.sectionText}>{project.description}</p>
            </section>

            <div className={styles.problemSolution}>
              <div className={styles.box}>
                <h3 className={styles.boxTitle}><Target size={20} className="text-primary" /> The challenge</h3>
                <p className={styles.boxText}>{project.challenge}</p>
              </div>
              <div className={styles.box}>
                <h3 className={styles.boxTitle}><Zap size={20} className="text-secondary" /> The Solution</h3>
                <p className={styles.boxText}>{project.solution}</p>
              </div>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarSection}>
              <h3 className={styles.sidebarTitle}>Key Features</h3>
              <ul className={styles.featureList}>
                {project.features.map((f, i) => (
                  <li key={i}><CheckCircle2 size={16} className="text-primary" /> {f}</li>
                ))}
              </ul>
            </div>

            <div className={styles.sidebarSection}>
              <h3 className={styles.sidebarTitle}>Tech Stack</h3>
              <div className={styles.techStack}>
                {project.techStack.map((tech, i) => (
                  <span key={i} className={styles.techBadge}>{tech}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Dynamic CTA */}
        <footer className={styles.footer}>
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>HAVE A <span className="text-gradient">SIMILAR IDEA?</span></h2>
            <Link to="/contact" className={styles.ctaBtn}>
              Let's Build It <ArrowRight size={18} />
            </Link>
          </div>
        </footer>
      </div>
    </motion.div>
  );
};

export default ProjectDetailPage;
