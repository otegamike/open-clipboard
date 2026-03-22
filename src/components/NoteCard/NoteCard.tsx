import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Edit2, Trash2, Check } from 'lucide-react';
import { Note } from '../../types';
import { Button } from '../Button/Button';
import { TextArea } from '../TextArea/TextArea';
import { useToast } from '../Toast/Toast';
import './NoteCard.css';

interface NoteCardProps {
  note: Note;
  onEdit: (id: string, newContent: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(note.content);
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { showToast } = useToast() ;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(note.content);
      setIsCopied(true);

      showToast("Copied to clipboard", 'success');
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const handleSave = async () => {
    if (content.trim() === '' || content === note.content) {
      setIsEditing(false);
      setContent(note.content);
      return;
    }
    
    setIsSaving(true);
    await onEdit(note.id, content);
    setIsSaving(false);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setIsDeleting(true);
      await onDelete(note.id);
      setIsDeleting(false);
    }
  };

  const formattedDate = new Date(note.timestamp).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <motion.div
      className="note-card"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <div className="note-card__header">
        <span className="note-card__date">{formattedDate}</span>
        <div className="note-card__actions">
          {isEditing ? (
            <>
              <Button variant="ghost" className="note-card__btn" onClick={() => {
                setIsEditing(false);
                setContent(note.content);
              }}>
                Cancel
              </Button>
              <Button variant="primary" className="note-card__btn" isLoading={isSaving} onClick={handleSave}>
                Save
              </Button>
            </>
          ) : (
            <>
              <button className="note-card__icon-btn" onClick={handleCopy} title="Copy">
                {isCopied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
              </button>
              <button className="note-card__icon-btn" onClick={() => setIsEditing(true)} title="Edit">
                <Edit2 size={16} />
              </button>
              <button className="note-card__icon-btn note-card__icon-btn--danger" onClick={handleDelete} disabled={isDeleting} title="Delete">
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="note-card__body">
        {isEditing ? (
          <TextArea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            autoResize
            autoFocus
          />
        ) : (
          <pre className="note-card__content">{note.content}</pre>
        )}
      </div>
    </motion.div>
  );
};
