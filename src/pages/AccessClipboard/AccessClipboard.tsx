import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import { useClipboard } from '../../context/ClipboardContext';
import { useToast } from '../../components/Toast/Toast';
import { ClipboardView } from '../ClipboardView/ClipboardView';
import './AccessClipboard.css';

export const AccessClipboard = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { clipboard, secretKey, login, isLoading } = useClipboard();
  const { showToast } = useToast();
  
  const [inputKey, setInputKey] = useState('');

  // If already authenticated for this ID, render the view
  if (clipboard && clipboard.id === id && secretKey) {
    return <ClipboardView />;
  }

  const handleAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    
    if (!inputKey.trim()) {
      showToast('Please enter the secret key', 'error');
      return;
    }

    const success = await login(id, inputKey);
    if (success) {
      showToast('Access granted', 'success');
      setInputKey('');
    } else {
      showToast('Invalid secret key or clipboard not found', 'error');
    }
  };

  return (
    <div className="access-page">
      <motion.div 
        className="access-page__container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="access-page__icon">
          <Lock size={32} />
        </div>
        <h2 className="access-page__title">Protected Clipboard</h2>
        <p className="access-page__subtitle">Please enter the secret key to access this clipboard.</p>
        
        <form onSubmit={handleAccess} className="access-page__form">
          <Input
            type="password"
            placeholder="Enter Secret Key"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            required
            autoFocus
          />
          <Button type="submit" isLoading={isLoading} className="access-page__submit">
            Unlock
          </Button>
        </form>
        <Button variant="ghost" onClick={() => navigate('/')} className="access-page__back">
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
};
