export interface Note {
  id: string;
  content: string;
  timestamp: string;
}

export interface ClipboardData {
  id: string;
  title: string;
  description?: string;
  notes: Note[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
