const APP_ID = import.meta.env.VITE_APP_ID || 'default';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5005';

export interface ContentChanges {
  [key: string]: string;
}

export const contentDataService = {
  async saveChanges(changes: ContentChanges): Promise<boolean> {
    try {
      const response = await fetch(`${API_URL}/app-files/${APP_ID}/content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ changes, timestamp: new Date().toISOString() })
      });
      return response.ok;
    } catch (error) {
      console.error('Failed to save to server, using localStorage:', error);
      localStorage.setItem(`content_${APP_ID}`, JSON.stringify(changes));
      return true;
    }
  },

  async loadChanges(): Promise<ContentChanges> {
    try {
      const response = await fetch(`${API_URL}/app-files/${APP_ID}/content`);
      if (response.ok) {
        const data = await response.json();
        return data.changes || {};
      }
    } catch (error) {
      console.error('Failed to load from server, using localStorage:', error);
    }

    // Fallback to localStorage
    const local = localStorage.getItem(`content_${APP_ID}`);
    return local ? JSON.parse(local) : {};
  }
};
