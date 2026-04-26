import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <img src="/Assets/Logos/JK_full_logo.png" alt="JK Tech AI" className={styles.logo} />
            <p className={styles.desc}>
              Elevating digital standards through high-fidelity engineering 
              and architectural precision.
            </p>
          </div>

          <div className={styles.column}>
            <h4 className={styles.heading}>Services</h4>
            <ul className={styles.list}>
              <li><Link to="/services" className={styles.link}>Custom Dev</Link></li>
              <li><Link to="/services" className={styles.link}>Logistics</Link></li>
              <li><Link to="/services" className={styles.link}>Restaurant</Link></li>
              <li><Link to="/services" className={styles.link}>E-Commerce</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.heading}>Sitemap</h4>
            <ul className={styles.list}>
              <li><Link to="/" className={styles.link}>Home</Link></li>
              <li><Link to="/projects" className={styles.link}>Projects</Link></li>
              <li><Link to="/about" className={styles.link}>About</Link></li>
              <li><Link to="/contact" className={styles.link}>Contact</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.heading}>Connect</h4>
            <ul className={styles.list}>
              <li><a href="https://linkedin.com" className={styles.link}>LinkedIn</a></li>
              <li><a href="https://github.com" className={styles.link}>GitHub</a></li>
              <li><a href="/contact" className={styles.link}>Get In Touch</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 JK Tech AI • Pushing the Boundaries of Digital Craft
          </p>
          <button onClick={scrollToTop} className={styles.scrollBtn} aria-label="Scroll to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
