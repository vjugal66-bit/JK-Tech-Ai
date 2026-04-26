import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, MessageSquare, Send, Globe } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import styles from './ContactPage.module.css';

const ContactPage = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    industry: 'Healthcare / Doctor',
    message: ''
  });
  const [status, setStatus] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Starting submission...', formData);
    
    if (!formData.name || !formData.message) {
      setStatus('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Establishing secure connection...');

    try {
      console.log('Accessing Firestore...');
      const colRef = collection(db, "inquiries");
      
      console.log('Sending document payload...');
      const docRef = await addDoc(colRef, {
        name: formData.name.trim(),
        industry: formData.industry,
        message: formData.message.trim(),
        timestamp: serverTimestamp(),
        read: false,
        source: 'web_contact_form',
        userAgent: navigator.userAgent
      });

      console.log('Success! Document ID:', docRef.id);
      setStatus('Transmission Complete! Our team will contact you soon.');
      setFormData({ name: '', industry: 'Healthcare / Doctor', message: '' });
    } catch (err: any) {
      console.error('FIREBASE ERROR:', err.code, err.message);
      
      // Attempt local storage fallback
      try {
        const newMessage = {
          ...formData,
          id: Date.now(),
          date: new Date().toLocaleString(),
          read: false,
          error: err.message
        };
        const existingMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        localStorage.setItem('contact_messages', JSON.stringify([newMessage, ...existingMessages]));
        setStatus(`Sent via Offline Mode (System: ${err.code || 'Network Error'})`);
        setFormData({ name: '', industry: 'Healthcare / Doctor', message: '' });
      } catch (localErr) {
        setStatus('Critical Error: Could not save message. Please check connection.');
      }
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(''), 6000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.page}
    >
      <Helmet>
        <title>Contact | Start Your Project with JK Tech AI</title>
        <meta name="description" content="Ready to transform your vision into a digital artifact? Contact Jugal Verma for a free consultation. Professional web architecture in Rajasthan, India." />
      </Helmet>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <span className={styles.label}>Get in Touch</span>
            <h1 className={styles.title}>MEET THE <br /> <span className="text-gradient">ARCHITECT</span></h1>
            <p className={styles.desc}>
              I am <strong>Jugal Verma</strong>, a professional dedicated to providing 
              bespoke digital solutions for visionaries and new ideas. 
              Let's bring your vision to life in the digital world.
            </p>
            
            <div className={styles.contactMethods}>
              <div className={styles.method}>
                <div className={styles.methodIcon}><Mail size={24} /></div>
                <div>
                  <span className={styles.methodLabel}>Email</span>
                  <p className={styles.methodValue}>hello@jktech.ai</p>
                </div>
              </div>
              <div className={styles.method}>
                <div className={styles.methodIcon}><MessageSquare size={24} /></div>
                <div>
                  <span className={styles.methodLabel}>WhatsApp & Call</span>
                  <p className={styles.methodValue}>+91 9983640037</p>
                </div>
              </div>
              <div className={styles.method}>
                <div className={styles.methodIcon}><Globe size={24} /></div>
                <div>
                  <span className={styles.methodLabel}>Location</span>
                  <p className={styles.methodValue}>Global / Digital Remote</p>
                </div>
              </div>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label>Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Industry</label>
              <select 
                value={formData.industry}
                onChange={(e) => setFormData({...formData, industry: e.target.value})}
              >
                <option>Healthcare / Doctor</option>
                <option>Hospitality / Restaurant</option>
                <option>Technical / Engineering</option>
                <option>Logistics / Courier</option>
                <option>E-Commerce</option>
                <option>Custom Solution</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label>Message</label>
              <textarea 
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              ></textarea>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Inquiry'} <Send size={18} />
            </button>
            {status && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.status}
              >
                {status}
              </motion.p>
            )}
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
