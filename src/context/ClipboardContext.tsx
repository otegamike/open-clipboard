import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ClipboardData } from '../types';
import { getClipboard } from '../services/clipboardService';

interface ClipboardContextType {
  clipboard: ClipboardData | null;
  secretKey: string | null;
  isLoading: boolean;
  error: string | null;
  login: (id: string, key: string) => Promise<boolean>;
  logout: () => void;
  refreshClipboard: () => Promise<void>;
  setClipboard: React.Dispatch<React.SetStateAction<ClipboardData | null>>;
}

const ClipboardContext = createContext<ClipboardContextType | undefined>(undefined);

export const ClipboardProvider = ({ children }: { children: ReactNode }) => {
  const [clipboard, setClipboard] = useState<ClipboardData | null>(null);
  const [secretKey, setSecretKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (id: string, key: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getClipboard(id, key);
      if (res.success && res.data) {
        setClipboard(res.data);
        setSecretKey(key);
        return true;
      } else {
        setError(res.error || 'Failed to access clipboard');
        return false;
      }
    } catch (err) {
      setError('Network error over mock API');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setClipboard(null);
    setSecretKey(null);
    setError(null);
  };

  const refreshClipboard = async () => {
    if (!clipboard || !secretKey) return;
    try {
        const res = await getClipboard(clipboard.id, secretKey);
        if (res.success && res.data) {
            setClipboard(res.data);
        }
    } catch (err) {
        console.error('Failed to refresh clipboard data', err);
    }
  };

  return (
    <ClipboardContext.Provider value={{ clipboard, secretKey, isLoading, error, login, logout, refreshClipboard, setClipboard }}>
      {children}
    </ClipboardContext.Provider>
  );
};

export const useClipboard = () => {
  const context = useContext(ClipboardContext);
  if (context === undefined) {
    throw new Error('useClipboard must be used within a ClipboardProvider');
  }
  return context;
};
