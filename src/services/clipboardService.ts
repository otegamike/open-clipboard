import { ClipboardData, ApiResponse, Note } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Mock DB mapped by clipboard ID
const mockDB: Record<string, { secretKey: string; data: ClipboardData }> = {};

// Helper to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const createClipboard = async (
  title: string,
  description: string,
  secretKey: string
): Promise<ApiResponse<string>> => {
  await delay(800);
  const id = uuidv4();
  mockDB[id] = {
    secretKey,
    data: {
      id,
      title,
      description,
      notes: [],
    },
  };
  return { success: true, data: id };
};

export const getClipboard = async (
  id: string,
  secretKey: string
): Promise<ApiResponse<ClipboardData>> => {
  await delay(500);
  const clipboard = mockDB[id];
  if (!clipboard) return { success: false, error: 'Clipboard not found' };
  if (clipboard.secretKey !== secretKey) return { success: false, error: 'Invalid secret key' };
  
  // Return a cloned version to avoid direct mutation
  return { success: true, data: JSON.parse(JSON.stringify(clipboard.data)) };
};

export const addNote = async (
  clipboardId: string,
  content: string,
  secretKey: string
): Promise<ApiResponse<Note>> => {
  await delay(500);
  const clipboard = mockDB[clipboardId];
  if (!clipboard || clipboard.secretKey !== secretKey) {
    return { success: false, error: 'Unauthorized' };
  }
  
  const newNote: Note = {
    id: uuidv4(),
    content,
    timestamp: new Date().toISOString(),
  };
  
  clipboard.data.notes.push(newNote);
  return { success: true, data: newNote };
};

export const editNote = async (
  clipboardId: string,
  noteId: string,
  content: string,
  secretKey: string
): Promise<ApiResponse<Note>> => {
  await delay(500);
  const clipboard = mockDB[clipboardId];
  if (!clipboard || clipboard.secretKey !== secretKey) {
    return { success: false, error: 'Unauthorized' };
  }
  
  const noteIndex = clipboard.data.notes.findIndex((n) => n.id === noteId);
  if (noteIndex === -1) return { success: false, error: 'Note not found' };
  
  clipboard.data.notes[noteIndex].content = content;
  return { success: true, data: clipboard.data.notes[noteIndex] };
};

export const deleteNote = async (
  clipboardId: string,
  noteId: string,
  secretKey: string
): Promise<ApiResponse<boolean>> => {
  await delay(500);
  const clipboard = mockDB[clipboardId];
  if (!clipboard || clipboard.secretKey !== secretKey) {
    return { success: false, error: 'Unauthorized' };
  }
  
  const noteIndex = clipboard.data.notes.findIndex((n) => n.id === noteId);
  if (noteIndex === -1) return { success: false, error: 'Note not found' };
  
  clipboard.data.notes.splice(noteIndex, 1);
  return { success: true, data: true };
};

export const updateSecretKey = async (
  clipboardId: string,
  oldKey: string,
  newKey: string
): Promise<ApiResponse<boolean>> => {
  await delay(800);
  const clipboard = mockDB[clipboardId];
  if (!clipboard || clipboard.secretKey !== oldKey) {
    return { success: false, error: 'Unauthorized' };
  }
  
  clipboard.secretKey = newKey;
  return { success: true, data: true };
};
