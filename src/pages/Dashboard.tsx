import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  LogOut, 
  Trash2, 
  CheckCircle2, 
  Clock,
  Briefcase,
  User,
  RefreshCw,
  Database
} from 'lucide-react';
import { db } from '../lib/firebase';
import { 
  collection, 
  getDocs, 
  deleteDoc, 
  doc, 
  updateDoc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import styles from './Dashboard.module.css';

interface Message {
  id: string;
  name?: string;
  timestamp?: any;
  read?: boolean;
  [key: string]: any; // Allow any dynamic fields
}

const Dashboard = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "inquiries"), orderBy("timestamp", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      
      setMessages(data);
    } catch (err) {
      console.error('Error fetching messages:', err);
      const storedMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      setMessages(storedMessages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchMessages();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const deleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, "inquiries", id));
      setMessages(messages.filter(m => m.id !== id));
      if (selectedMessage?.id === id) setSelectedMessage(null);
    } catch (err) {
      console.error('Error deleting:', err);
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      localStorage.setItem('contact_messages', JSON.stringify(updated));
      if (selectedMessage?.id === id) setSelectedMessage(null);
    }
  };

  const toggleRead = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, "inquiries", id), {
        read: !currentStatus
      });
      setMessages(messages.map(m => m.id === id ? { ...m, read: !currentStatus } : m));
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, read: !currentStatus });
      }
    } catch (err) {
      console.error('Error updating status:', err);
      const updated = messages.map(m => m.id === id ? { ...m, read: !m.read } : m);
      setMessages(updated);
      localStorage.setItem('contact_messages', JSON.stringify(updated));
    }
  };

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <LayoutDashboard size={24} />
          <span>Intelligence <span className="text-gradient">Center</span></span>
        </div>
        
        <nav className={styles.nav}>
          <button className={styles.navItemActive}>
            <MessageSquare size={20} /> Inquiries
          </button>
        </nav>

        <button onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut size={20} /> Logout
        </button>
      </aside>

      <main className={styles.content}>
        <header className={styles.header}>
          <div className={styles.headerTop}>
            <div>
              <h1>Client Interactions</h1>
              <p>Review and manage incoming project requests</p>
            </div>
            <button onClick={fetchMessages} className={styles.refreshBtn} disabled={loading}>
              <RefreshCw size={20} className={loading ? styles.spin : ''} />
            </button>
          </div>
        </header>

        <div className={styles.grid}>
          <section className={styles.messageList}>
            <div className={styles.listHeader}>
              <span>All Messages ({messages.length})</span>
            </div>
            
            <div className={styles.listContainer}>
              {loading ? (
                <div className={styles.emptyState}>
                  <RefreshCw size={48} className={styles.spin} />
                  <p>Fetching intelligence...</p>
                </div>
              ) : messages.length === 0 ? (
                <div className={styles.emptyState}>
                  <MessageSquare size={48} opacity={0.2} />
                  <p>No messages yet</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <motion.div 
                    key={msg.id}
                    layoutId={msg.id.toString()}
                    onClick={() => setSelectedMessage(msg)}
                    className={`${styles.messageCard} ${selectedMessage?.id === msg.id ? styles.activeCard : ''} ${!msg.read ? styles.unread : ''}`}
                  >
                    <div className={styles.cardHeader}>
                      <span className={styles.msgName}>{msg.name || 'Anonymous'}</span>
                      <span className={styles.msgDate}>
                        {msg.timestamp?.seconds 
                          ? new Date(msg.timestamp.seconds * 1000).toLocaleDateString() 
                          : 'Pending'}
                      </span>
                    </div>
                    <div className={styles.cardPreview}>
                      {msg.message ? msg.message.substring(0, 60) + '...' : 'No content'}
                    </div>
                    <div className={styles.cardFooter}>
                      <span className={styles.msgIndustry}>{msg.industry || 'Unknown'}</span>
                      {!msg.read && <span className={styles.unreadBadge}>New</span>}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </section>

          <section className={styles.messageDetail}>
            <AnimatePresence mode="wait">
              {selectedMessage ? (
                <motion.div 
                  key={selectedMessage.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className={styles.detailContent}
                >
                  <div className={styles.detailHeader}>
                    <div className={styles.detailUser}>
                      <div className={styles.avatar}>{selectedMessage.name ? selectedMessage.name[0] : '?'}</div>
                      <div>
                        <h2>{selectedMessage.name || 'Anonymous Inquiry'}</h2>
                        <div className={styles.detailMeta}>
                          <span><Briefcase size={14} /> {selectedMessage.industry || 'General'}</span>
                          <span><Clock size={14} /> 
                            {selectedMessage.timestamp?.seconds 
                              ? new Date(selectedMessage.timestamp.seconds * 1000).toLocaleString() 
                              : 'Just now'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.detailActions}>
                      <button 
                        onClick={() => toggleRead(selectedMessage.id, !!selectedMessage.read)}
                        className={selectedMessage.read ? styles.actionBtn : styles.actionBtnActive}
                        title={selectedMessage.read ? "Mark as Unread" : "Mark as Read"}
                      >
                        <CheckCircle2 size={20} />
                      </button>
                      <button 
                        onClick={() => deleteMessage(selectedMessage.id)}
                        className={styles.deleteBtn}
                        title="Delete Message"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.messageBody}>
                    <div className={styles.fieldGrid}>
                      {Object.entries(selectedMessage).map(([key, value]) => {
                        // Skip internal fields
                        if (['id', 'timestamp', 'read', 'name', 'industry'].includes(key)) return null;
                        return (
                          <div key={key} className={styles.fieldItem}>
                            <h3 className={styles.fieldLabel}>{key}</h3>
                            <p className={styles.fieldValue}>{String(value)}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className={styles.selectPrompt}>
                  <Database size={64} opacity={0.1} />
                  <p>Select an inquiry to view intelligence data</p>
                </div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
