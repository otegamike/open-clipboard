import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Plus, Key, Share, LogOut } from 'lucide-react';
import { useClipboard } from '../../context/ClipboardContext';
import { useToast } from '../../components/Toast/Toast';
import { Button } from '../../components/Button/Button';
import { TextArea } from '../../components/TextArea/TextArea';
import { Input } from '../../components/Input/Input';
import { NoteCard } from '../../components/NoteCard/NoteCard';
import { addNote, editNote, deleteNote, updateSecretKey } from '../../services/clipboardService';
import './ClipboardView.css';

export const ClipboardView = () => {
  const { clipboard, secretKey, refreshClipboard, logout } = useClipboard();
  const { showToast } = useToast();
  
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [isUpdatingKey, setIsUpdatingKey] = useState(false);
  const [newKey, setNewKey] = useState('');

  if (!clipboard || !secretKey) return null;

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;
    
    setIsAddingNote(true);
    const res = await addNote(clipboard.id, newNoteContent, secretKey);
    if (res.success) {
      showToast('Note added', 'success');
      setNewNoteContent('');
      await refreshClipboard();
    } else {
      showToast(res.error || 'Failed to add note', 'error');
    }
    setIsAddingNote(false);
  };

  const handleEditNote = async (noteId: string, content: string) => {
    const res = await editNote(clipboard.id, noteId, content, secretKey);
    if (res.success) {
      showToast('Note updated', 'success');
      await refreshClipboard();
    } else {
      showToast(res.error || 'Failed to update note', 'error');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    const res = await deleteNote(clipboard.id, noteId, secretKey);
    if (res.success) {
      showToast('Note deleted', 'success');
      await refreshClipboard();
    } else {
      showToast(res.error || 'Failed to delete note', 'error');
    }
  };

  const handleUpdateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || newKey.length < 4) {
      showToast('Key must be at least 4 characters long', 'error');
      return;
    }

    const res = await updateSecretKey(clipboard.id, secretKey, newKey);
    if (res.success) {
      showToast('Secret key updated successfully. Please log in again.', 'success');
      setIsUpdatingKey(false);
      setNewKey('');
      logout();
    } else {
      showToast(res.error || 'Failed to update key', 'error');
    }
  };

  const handleShare = () => {
    const shareData = {
      title: clipboard.title,
      text: 'Check out my clipboard',
      url: window.location.href,
    };

    // Check if the API is supported and the data is valid for sharing
    if (navigator.share && navigator.canShare(shareData)) {
      navigator.share(shareData)
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing', error));
    } else {
      // Provide a fallback mechanism if not supported
      console.log('Web Share API not supported on this browser.');
      // Example fallback: Copy URL to clipboard
      navigator.clipboard.writeText(shareData.url);
    }
  };

  const [hover, setHover] = useState<'updateKey' | 'share' | 'logout' | null>(null);

  const handleHover = (action: 'updateKey' | 'share' | 'logout' | null) => {
    setHover(action);
  };

  return (
    <div className="view-page">
      <div className="view-page__container">
        
        <header className="view-page__header">
          <div className="view-page__header-content">
            <h1 className="view-page__title">{clipboard.title}</h1>
            {clipboard.description && <p className="view-page__desc">{clipboard.description}</p>}
          </div>
          <div className="view-page__header-actions">
            <Button variant="secondary" onClick={() => setIsUpdatingKey(!isUpdatingKey)} onMouseEnter={() => handleHover('updateKey')} onMouseLeave={() => handleHover(null)}>
              <Key size={16} /> 
              <motion.span style={buttonTextStyle} variants={buttonTextVariants} animate={hover === 'updateKey' ? 'visible' : 'hidden'} exit="hidden"  className='button__text'>Update Key</motion.span>
            </Button>
            <Button variant="secondary" onClick={() => handleShare()} onMouseEnter={() => handleHover('share')} onMouseLeave={() => handleHover(null)}>
              <Share size={16} /> 
              <motion.span style={buttonTextStyle} variants={buttonTextVariants} animate={hover === 'share' ? 'visible' : 'hidden'} exit="hidden" className='button__text'>Share</motion.span>
            </Button>
            <Button onClick={logout} onMouseEnter={() => handleHover('logout')} onMouseLeave={() => handleHover(null)}>
              <LogOut size={16} />
              <motion.span style={buttonTextStyle} variants={buttonTextVariants} animate={hover === 'logout' ? 'visible' : 'hidden'} exit="hidden" className='button__text'>Logout</motion.span>
            </Button>
          </div>
        </header>

        <AnimatePresence>
          {isUpdatingKey && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="view-page__update-key"
              onSubmit={handleUpdateKey}
            >
              <Input
                type="password"
                placeholder="Enter new secret key"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                required
              />
              <Button type="submit" variant="primary">Save Key</Button>
              <Button type="button" variant="ghost" onClick={() => setIsUpdatingKey(false)}>Cancel</Button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="view-page__add-note">
          <form onSubmit={handleAddNote}>
            <TextArea
              placeholder="Write a new note..."
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              autoResize
              className="view-page__add-input"
            />
            <div className="view-page__add-actions">
              <Button type="submit" isLoading={isAddingNote} disabled={!newNoteContent.trim()}>
                <Plus size={18} /> Add Note
              </Button>
            </div>
          </form>
        </div>

        <div className="view-page__notes">
          <h3 className="view-page__notes-title">Notes ({clipboard.notes.length})</h3>
          
          {clipboard.notes.length === 0 ? (
            <div className="view-page__empty">
              <p>No notes yet. Add your first note above!</p>
            </div>
          ) : (
            <div className="view-page__notes-grid">
              <AnimatePresence>
                {[...clipboard.notes].reverse().map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const buttonTextStyle = {
  display: 'inline-block',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  transition: 'all 0.3s ease',
  fontSize: 'small',
}

const buttonTextVariants: Variants = {
  hidden: {
    opacity: 0,
    width: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
  visible: {
    opacity: 1,
    width: 'auto',
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};