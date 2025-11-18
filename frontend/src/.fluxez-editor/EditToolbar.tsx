import React from 'react';
import { useEditMode } from './EditModeContext';

export function EditToolbar() {
  const { isEditMode, hasChanges, saveAllChanges, discardChanges } = useEditMode();

  // Only show when in edit mode and there are unsaved changes
  if (!isEditMode || !hasChanges) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#1e1e1e',
      color: 'white',
      borderRadius: '9999px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      zIndex: 9999,
      fontFamily: 'ui-sans-serif, system-ui, sans-serif'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          width: '0.5rem',
          height: '0.5rem',
          backgroundColor: '#fbbf24',
          borderRadius: '9999px',
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}></div>
        <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>You have unsaved changes</span>
      </div>
      <button
        onClick={discardChanges}
        style={{
          color: '#9ca3af',
          fontSize: '0.875rem',
          padding: '0.375rem 0.75rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Discard
      </button>
      <button
        onClick={saveAllChanges}
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '0.375rem 1.25rem',
          borderRadius: '9999px',
          fontSize: '0.875rem',
          fontWeight: '500',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Save
      </button>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </div>
  );
}
