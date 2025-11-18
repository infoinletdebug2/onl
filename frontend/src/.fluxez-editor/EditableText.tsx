import React, { useRef, useEffect } from 'react';
import { useEditMode } from './EditModeContext';

interface EditableTextProps {
  id: string;
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  placeholder?: string;
}

export function EditableText({
  id,
  children,
  as: Component = 'span',
  className = '',
  placeholder = 'Click to edit...'
}: EditableTextProps) {
  const { isEditMode, updateContent, changedContent } = useEditMode();
  const elementRef = useRef<HTMLElement>(null);

  // Load saved content on mount
  useEffect(() => {
    if (elementRef.current && changedContent.has(id)) {
      elementRef.current.innerHTML = changedContent.get(id) || '';
    }
  }, [id, changedContent]);

  const handleBlur = () => {
    if (elementRef.current) {
      const newContent = elementRef.current.innerHTML || '';
      updateContent(id, newContent);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Save on Ctrl+S
    if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleBlur();
    }
  };

  const editableProps = isEditMode ? {
    contentEditable: true,
    suppressContentEditableWarning: true,
    'data-editable-id': id,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    style: {
      outline: 'none',
      cursor: 'text',
      minHeight: '1em',
      border: '2px dashed transparent',
      borderRadius: '4px',
      padding: '2px 4px',
      margin: '-2px -4px',
      transition: 'border-color 0.2s ease',
    },
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      e.currentTarget.style.borderColor = '#3b82f6';
      e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.05)';
    },
    onBlurCapture: (e: React.FocusEvent<HTMLElement>) => {
      e.currentTarget.style.borderColor = 'transparent';
      e.currentTarget.style.backgroundColor = 'transparent';
    },
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (!document.activeElement?.contains(e.currentTarget)) {
        e.currentTarget.style.borderColor = '#93c5fd';
      }
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      if (!document.activeElement?.contains(e.currentTarget)) {
        e.currentTarget.style.borderColor = 'transparent';
      }
    },
  } : {};

  return (
    <Component
      ref={elementRef as any}
      className={className}
      {...editableProps}
    >
      {children || (isEditMode ? placeholder : '')}
    </Component>
  );
}
