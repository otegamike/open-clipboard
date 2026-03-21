import { ClipboardData, ApiResponse, Note } from '../types';
import { api } from './api';

export const createClipboard = async (
  title: string,
  description: string,
  secretKey: string
): Promise<ApiResponse<string>> => {
  try {
    const response = await api.post('/clipboard/create', {
      title,
      description,
      secretKey,
    });
    // The backend returns { clipboardLink: "..." } where clipboardLink contains the link
    // We should parse the actual ID from the link.
    const linkStr = response.data.clipboardLink;
    const id = linkStr.split('/').pop() || '';
    return { success: true, data: id };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Failed to create clipboard' };
  }
};

export const getClipboard = async (
  id: string,
  secretKey: string
): Promise<ApiResponse<ClipboardData>> => {
  try {
    const response = await api.get(`/clipboard/get/${id}`, {
      headers: { 'x-secret-key': secretKey }
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Clipboard not found' };
  }
};

export const addNote = async (
  clipboardId: string,
  content: string,
  secretKey: string
): Promise<ApiResponse<Note>> => {
  try {
    const response = await api.post(`/clipboard/add-note`, {
      clipboardId,
      content,
      secretKey,
    });
    return { success: true, data: response.data.note };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Failed to add note' };
  }
};

export const editNote = async (
  clipboardId: string,
  noteId: string,
  content: string,
  secretKey: string
): Promise<ApiResponse<Note>> => {
  try {
    const response = await api.put(`/clipboard/edit-note`, {
      clipboardId,
      noteId,
      content,
      secretKey,
    });
    return { success: true, data: response.data.note };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Failed to edit note' };
  }
};

export const deleteNote = async (
  clipboardId: string,
  noteId: string,
  secretKey: string
): Promise<ApiResponse<boolean>> => {
  try {
    await api.post(`/clipboard/delete-note`, {
      clipboardId,
      noteId,
      secretKey,
    });
    return { success: true, data: true };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Failed to delete note' };
  }
};

export const updateSecretKey = async (
  clipboardId: string,
  oldKey: string,
  newKey: string
): Promise<ApiResponse<boolean>> => {
  try {
    await api.put(`/clipboard/update-secret-key`, {
      clipboardId,
      oldKey,
      newKey,
    });
    return { success: true, data: true };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || 'Failed to update secret key' };
  }
};
