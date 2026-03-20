import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import { TextArea } from '../../components/TextArea/TextArea';
import { createClipboard } from '../../services/clipboardService';
import { useToast } from '../../components/Toast/Toast';
import './CreateClipboard.css';

export const CreateClipboard = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !secretKey.trim()) {
      showToast('Title and Secret Key are required', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const res = await createClipboard(title, description, secretKey);
      if (res.success && res.data) {
        setGeneratedId(res.data);
        showToast('Clipboard created successfully!', 'success');
      } else {
        showToast(res.error || 'Failed to create clipboard', 'error');
      }
    } catch (err) {
      showToast('An unexpected error occurred', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyLink = async () => {
    if (!generatedId) return;
    const link = `${window.location.origin}/clipboard/${generatedId}`;
    try {
      await navigator.clipboard.writeText(link);
      setIsCopied(true);
      showToast('Link copied to clipboard!', 'success');
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      showToast('Failed to copy link', 'error');
    }
  };

  return (
    <div className="create-page">
      <motion.div 
        className="create-page__container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {!generatedId ? (
          <>
            <div className="create-page__header">
              <h2>Create New Clipboard</h2>
              <p>Set a title and a strong secret key to protect your data.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="create-page__form">
              <Input
                label="Clipboard Title"
                placeholder="e.g., Marketing Campaign Notes"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              
              <TextArea
                label="Description (Optional)"
                placeholder="Briefly describe what this clipboard is for..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              
              <Input
                label="Secret Key (Password)"
                type="password"
                placeholder="Choose a strong password"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                required
                minLength={4}
              />
              
              <Button type="submit" className="create-page__submit" isLoading={isLoading}>
                Create Clipboard
              </Button>
            </form>
          </>
        ) : (
          <motion.div 
            className="create-page__success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="success-icon">
              <Check size={32} />
            </div>
            <h2>Clipboard Ready!</h2>
            <p>Your clipboard is secure. Share the link below to grant access.</p>
            
            <div className="shareable-link">
              <input 
                type="text" 
                readOnly 
                value={`${window.location.origin}/clipboard/${generatedId}`} 
                className="shareable-link__input"
              />
              <Button onClick={handleCopyLink} variant="secondary" className="shareable-link__btn">
                {isCopied ? <Check size={18} /> : <Copy size={18} />}
              </Button>
            </div>
            
            <Link to={`/clipboard/${generatedId}`}>
              <Button className="create-page__open-btn">
                Open Clipboard <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
