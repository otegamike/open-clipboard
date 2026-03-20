import React from 'react';
import { motion } from 'framer-motion';
import { Lock, FileText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ClipboardCard.css';

interface ClipboardCardProps {
  id: string;
  title: string;
  description?: string;
  noteCount?: number;
}

export const ClipboardCard: React.FC<ClipboardCardProps> = ({ id, title, description, noteCount }) => {
  return (
    <motion.div
      className="clipboard-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
    >
      <div className="clipboard-card__header">
        <h3 className="clipboard-card__title">{title}</h3>
        <Lock className="clipboard-card__icon" size={18} />
      </div>
      
      {description && <p className="clipboard-card__desc">{description}</p>}
      
      <div className="clipboard-card__footer">
        <div className="clipboard-card__meta">
          <FileText size={16} />
          <span>{noteCount !== undefined ? `${noteCount} Notes` : 'Protected'}</span>
        </div>
        
        <Link to={`/clipboard/${id}`} className="clipboard-card__link">
          Open <ExternalLink size={14} />
        </Link>
      </div>
    </motion.div>
  );
};
