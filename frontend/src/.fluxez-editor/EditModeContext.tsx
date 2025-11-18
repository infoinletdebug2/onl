import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface StyleChanges {
  [property: string]: string;
}

interface EditModeContextType {
  isEditMode: boolean;
  setEditMode: (value: boolean) => void;
  hasChanges: boolean;
  setHasChanges: (value: boolean) => void;
  changedContent: Map<string, string>;
  changedStyles: Map<string, StyleChanges>;
  updateContent: (id: string, content: string) => void;
  updateStyles: (id: string, styles: StyleChanges) => void;
  saveAllChanges: () => Promise<void>;
  discardChanges: () => void;
}

const EditModeContext = createContext<EditModeContextType | null>(null);

export function EditModeProvider({ children }: { children: ReactNode }) {
  const [isEditMode, setEditMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [changedContent, setChangedContent] = useState(new Map<string, string>());
  const [changedStyles, setChangedStyles] = useState(new Map<string, StyleChanges>());

  // Load saved edits on mount (ONLY in development, NOT in production)
  useEffect(() => {
    const loadSavedEdits = async () => {
      try {
        const appId = import.meta.env.VITE_APP_ID;
        const platformApiUrl = import.meta.env.VITE_PLATFORM_API_URL || 'http://localhost:5005/api/v1';

        if (!appId) {
          console.warn('⚠️ VITE_APP_ID not set, skipping load');
          return;
        }

        // PRODUCTION: Changes are baked into source code, no loading needed
        const isProduction = window.location.hostname.includes('.pages.dev') || import.meta.env.PROD;
        const isInIframe = window.self !== window.top;

        if (isProduction && !isInIframe) {
          console.log('🚀 Production mode: Changes already in source code');
          return;
        }

        // DEVELOPMENT: Load from platform API to restore state after HMR reload
        console.log('📥 Development mode: Loading saved edits from platform API');
        const response = await fetch(`${platformApiUrl}/app-files/visual-edits`, {
          headers: {
            'x-app-id': appId,
            'x-organization-id': '',
            'x-project-id': ''
          }
        });

        if (response.ok) {
          const data = await response.json();
          // Note: Backend now returns empty because edits are in source code
          // But we keep this for backward compatibility
          if (data.changes && Object.keys(data.changes).length > 0) {
            setChangedContent(new Map(Object.entries(data.changes)) as Map<string, string>);
            console.log('📥 Loaded content edits:', Object.keys(data.changes).length);
          }
          if (data.styles && Object.keys(data.styles).length > 0) {
            setChangedStyles(new Map(Object.entries(data.styles)) as Map<string, StyleChanges>);
            console.log('📥 Loaded style edits:', Object.keys(data.styles).length);
          }
        }
      } catch (error) {
        console.log('ℹ️ No saved edits to load (this is normal)');
      }
    };

    loadSavedEdits();
  }, []);

  // Listen for postMessage from parent window (Fluxez platform)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Accept messages from parent window
      if (event.data && event.data.type === 'toggleEditMode' && event.data.source === 'fluxez-platform') {
        console.log('📨 Received edit mode toggle from platform:', event.data.isEditMode);
        setEditMode(event.data.isEditMode);
      }
    };

    window.addEventListener('message', handleMessage);

    // Notify parent that we're ready to receive messages
    if (window.parent !== window) {
      window.parent.postMessage({
        type: 'editorReady',
        source: 'fluxez-app'
      }, '*');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const updateContent = (id: string, content: string) => {
    setChangedContent(prev => {
      const newMap = new Map(prev);
      newMap.set(id, content);
      return newMap;
    });
    setHasChanges(true);
  };

  const updateStyles = (id: string, styles: StyleChanges) => {
    setChangedStyles(prev => {
      const newMap = new Map(prev);
      const existing = newMap.get(id) || {};
      newMap.set(id, { ...existing, ...styles });
      return newMap;
    });
    setHasChanges(true);
  };

  const saveAllChanges = async () => {
    try {
      const appId = import.meta.env.VITE_APP_ID;
      // Visual editing uses platform API (has file system access to save edits to disk)
      // NOT the generated backend (runs on Cloudflare, no file system access)
      const platformApiUrl = import.meta.env.VITE_PLATFORM_API_URL || 'http://localhost:5005/api/v1';

      if (!appId) {
        console.error('❌ VITE_APP_ID not set in environment variables');
        throw new Error('App ID not configured');
      }

      console.log('💾 Saving visual edits to platform...', {
        appId,
        platformApiUrl,
        contentChanges: changedContent.size,
        styleChanges: changedStyles.size
      });

      // Collect FULL context for each changed element (for 100% accurate source code matching)
      const originalTexts: Record<string, string> = {};
      const parentTags: Record<string, string> = {};
      const classNames: Record<string, string> = {};

      const collectContext = (id: string) => {
        const element = document.querySelector(`[data-editable-id="${id}"]`);
        if (element) {
          originalTexts[id] = element.getAttribute('data-original-text') || '';
          parentTags[id] = element.getAttribute('data-parent-tag') || '';
          classNames[id] = element.getAttribute('data-class-name') || '';
        }
      };

      changedContent.forEach((_, id) => collectContext(id));
      changedStyles.forEach((_, id) => {
        if (!originalTexts[id]) collectContext(id);
      });

      console.log('📤 Sending context for matching:', { originalTexts, parentTags, classNames });

      // Save to platform backend (NOT generated backend)
      const response = await fetch(`${platformApiUrl}/app-files/visual-edits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-app-id': appId,
          'x-organization-id': '',
          'x-project-id': ''
        },
        body: JSON.stringify({
          changes: Object.fromEntries(changedContent),
          styles: Object.fromEntries(changedStyles),
          originalTexts, // Full original text (not truncated)
          parentTags, // Parent element context
          classNames // CSS classes for additional matching
        })
      });

      if (response.ok) {
        const result = await response.json();
        setHasChanges(false);
        console.log('✅ Visual edits saved successfully:', result);
      } else {
        const errorText = await response.text();
        console.error('❌ Save failed:', response.status, errorText);
        throw new Error(`Failed to save: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to save changes:', error);
      // Save to localStorage as fallback
      const appId = import.meta.env.VITE_APP_ID || 'default';
      localStorage.setItem(`visual_edits_${appId}`, JSON.stringify({
        changes: Object.fromEntries(changedContent),
        styles: Object.fromEntries(changedStyles)
      }));
      setHasChanges(false);
      console.log('⚠️ Visual edits saved locally (fallback)');
    }
  };

  const discardChanges = () => {
    setChangedContent(new Map());
    setChangedStyles(new Map());
    setHasChanges(false);
    window.location.reload();
  };

  return (
    <EditModeContext.Provider value={{
      isEditMode,
      setEditMode,
      hasChanges,
      setHasChanges,
      changedContent,
      changedStyles,
      updateContent,
      updateStyles,
      saveAllChanges,
      discardChanges
    }}>
      {children}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const context = useContext(EditModeContext);
  if (!context) {
    throw new Error('useEditMode must be used within EditModeProvider');
  }
  return context;
}
