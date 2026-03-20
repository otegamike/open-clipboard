import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Lock, Share2 } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import './Landing.css';

export const Landing = () => {
  return (
    <div className="landing">
      <div className="landing__hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="landing__content"
        >
          <h1 className="landing__title">
            Secure, Shareable <span className="text-primary">Text Snippets</span>
          </h1>
          <p className="landing__subtitle">
            Open Clipboard is the fastest way to create password-protected text clipboards. Share with your team, access from anywhere, and keep your data secure.
          </p>
          <div className="landing__actions">
            <Link to="/create">
              <Button className="landing__btn">Create Clipboard</Button>
            </Link>
            <Button variant="secondary" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>

      <div id="features" className="landing__features">
        <motion.div 
          className="feature-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="feature-card__icon"><Lock size={24} /></div>
          <h3>Password Protected</h3>
          <p>Every clipboard you create is secured by a user-defined secret key. Your data, your rules.</p>
        </motion.div>
        
        <motion.div 
          className="feature-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <div className="feature-card__icon"><FileText size={24} /></div>
          <h3>Rich Text Notes</h3>
          <p>Add, edit, and organize multiple text snippets within a single clipboard effortlessly.</p>
        </motion.div>
        
        <motion.div 
          className="feature-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="feature-card__icon"><Share2 size={24} /></div>
          <h3>Easy Sharing</h3>
          <p>Generate unique links instantly to share your clipboards with clients or colleagues.</p>
        </motion.div>
      </div>
    </div>
  );
};
