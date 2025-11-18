import React, { useState, useEffect, useRef } from 'react';
import { EditModeProvider, useEditMode } from './EditModeContext';
import { EditToolbar } from './EditToolbar';
import { FloatingToolbar } from './FloatingToolbar';

interface InlineEditorWrapperProps {
  children: React.ReactNode;
}

function EditorContent({ children }: { children: React.ReactNode }) {
  const { isEditMode, updateContent, changedContent, changedStyles } = useEditMode();
  const [focusedElement, setFocusedElement] = useState<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const editableElementsRef = useRef<Set<HTMLElement>>(new Set());
  const elementIdMapRef = useRef<Map<HTMLElement, string>>(new Map());
  const appliedEditsRef = useRef<boolean>(false);

  // Apply saved edits on initial load (even when not in edit mode)
  useEffect(() => {
    if (!contentRef.current) return;
    if (changedContent.size === 0 && changedStyles.size === 0) return;

    // Apply saved content and styles to matching elements
    const applyEdits = () => {
      const textSelectors = 'h1, h2, h3, h4, h5, h6, p, span, div, li, td, th, label, button, a';
      const elements = contentRef.current?.querySelectorAll(textSelectors) || [];

      console.log('🎨 Applying saved edits to', elements.length, 'elements');
      console.log('Content changes:', changedContent.size, 'Style changes:', changedStyles.size);

      let appliedCount = 0;
      elements.forEach((el, index) => {
        const element = el as HTMLElement;

        // Only check elements with direct text content
        const hasDirectText = Array.from(element.childNodes).some(
          node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
        );
        const isLeafWithText = element.children.length === 0 && element.textContent?.trim();

        if (!hasDirectText && !isLeafWithText) return;

        // Generate stable ID (without text preview for stability)
        const tagName = element.tagName.toLowerCase();
        const id = `${tagName}-${index}`;

        // Apply saved content if exists
        if (changedContent.has(id)) {
          element.innerHTML = changedContent.get(id) || '';
          console.log('📝 Applied saved content to:', id);
          appliedCount++;
        }

        // Apply saved styles if exists
        if (changedStyles.has(id)) {
          const styles = changedStyles.get(id);
          if (styles) {
            Object.entries(styles).forEach(([prop, value]) => {
              (element.style as any)[prop] = value;
              console.log('🎨 Applied style', prop, '=', value, 'to:', id);
            });
            appliedCount++;
          }
        }
      });

      console.log('✅ Applied edits to', appliedCount, 'elements');
      appliedEditsRef.current = true;
    };

    // Wait for DOM to be ready
    const timer = setTimeout(applyEdits, 100);
    return () => clearTimeout(timer);
  }, [changedContent, changedStyles]);

  // Make all text elements editable when entering edit mode
  useEffect(() => {
    if (!contentRef.current) return;

    const textSelectors = 'h1, h2, h3, h4, h5, h6, p, span, div, li, td, th, label, button, a';
    const elements = contentRef.current.querySelectorAll(textSelectors);

    if (isEditMode) {
      // Enter edit mode - make text elements editable
      elements.forEach((el, index) => {
        const element = el as HTMLElement;

        // Skip if already editable or is a container with only element children
        if (element.hasAttribute('data-editable-id')) return;

        // Only make elements with direct text content editable
        const hasDirectText = Array.from(element.childNodes).some(
          node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
        );

        // Also check if it's a leaf element with text
        const isLeafWithText = element.children.length === 0 && element.textContent?.trim();

        if (!hasDirectText && !isLeafWithText) return;

        // Skip toolbar elements
        if (element.closest('[data-toolbar]')) return;

        // Generate stable ID (without text preview for stability across reloads)
        const tagName = element.tagName.toLowerCase();
        const id = `${tagName}-${index}`;
        element.setAttribute('data-editable-id', id);
        element.setAttribute('contenteditable', 'true');
        element.setAttribute('data-original-content', element.innerHTML);

        // Store FULL original text for backend source code matching (100% accuracy)
        // Also store parent context for better matching
        const fullText = (element.textContent || '').trim();
        const parentTag = element.parentElement?.tagName.toLowerCase() || '';
        const className = element.className || '';

        element.setAttribute('data-original-text', fullText);
        element.setAttribute('data-parent-tag', parentTag);
        element.setAttribute('data-class-name', className);

        // Store reference
        editableElementsRef.current.add(element);
        elementIdMapRef.current.set(element, id);

        // Apply saved content if exists
        if (changedContent.has(id)) {
          element.innerHTML = changedContent.get(id) || '';
        }

        // Apply saved styles if exists
        if (changedStyles.has(id)) {
          const styles = changedStyles.get(id);
          if (styles) {
            Object.entries(styles).forEach(([prop, value]) => {
              (element.style as any)[prop] = value;
            });
          }
        }

        // Add input handler to track changes immediately
        const handleInput = () => {
          const newContent = element.innerHTML;
          updateContent(id, newContent);
        };

        // Add blur handler to save changes
        const handleBlur = () => {
          const newContent = element.innerHTML;
          const originalContent = element.getAttribute('data-original-content');
          if (newContent !== originalContent) {
            updateContent(id, newContent);
          }
        };

        element.addEventListener('input', handleInput);
        element.addEventListener('blur', handleBlur);
        (element as any).__editableInputHandler = handleInput;
        (element as any).__editableBlurHandler = handleBlur;
      });
    } else {
      // Exit edit mode - remove editable attributes
      editableElementsRef.current.forEach(element => {
        element.removeAttribute('contenteditable');
        element.removeAttribute('data-editable-id');
        element.removeAttribute('data-original-content');

        // Remove event handlers
        if ((element as any).__editableInputHandler) {
          element.removeEventListener('input', (element as any).__editableInputHandler);
          delete (element as any).__editableInputHandler;
        }
        if ((element as any).__editableBlurHandler) {
          element.removeEventListener('blur', (element as any).__editableBlurHandler);
          delete (element as any).__editableBlurHandler;
        }
      });
      editableElementsRef.current.clear();
      elementIdMapRef.current.clear();
      setFocusedElement(null);
    }
  }, [isEditMode, updateContent, changedContent, changedStyles]);

  useEffect(() => {
    if (!isEditMode) {
      setFocusedElement(null);
      return;
    }

    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.hasAttribute('data-editable-id')) {
        setFocusedElement(target);
      }
    };

    const handleBlur = (e: FocusEvent) => {
      // Delay to check if focus moved to toolbar
      setTimeout(() => {
        const activeElement = document.activeElement;
        const isToolbarFocused = activeElement?.closest('[data-toolbar]');
        const isToolbarStillOpen = document.querySelector('[data-toolbar="floating"]');
        if (!isToolbarFocused && !isToolbarStillOpen) {
          setFocusedElement(null);
        }
      }, 200);
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const editableElement = target.closest('[data-editable-id]') as HTMLElement;
      if (editableElement) {
        setFocusedElement(editableElement);
      } else if (!target.closest('[data-toolbar]')) {
        setFocusedElement(null);
      }
    };

    document.addEventListener('focusin', handleFocus);
    document.addEventListener('focusout', handleBlur);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
      document.removeEventListener('click', handleClick);
    };
  }, [isEditMode]);

  return (
    <div className={isEditMode ? 'edit-mode-active' : ''}>
      <EditToolbar />
      <div ref={contentRef}>
        {children}
      </div>

      {/* Floating formatting toolbar */}
      <FloatingToolbar targetElement={focusedElement} />

      {isEditMode && (
        <style>
          {`
            .edit-mode-active [data-editable-id] {
              cursor: text;
              transition: box-shadow 0.2s ease, background-color 0.2s ease;
              position: relative;
            }
            .edit-mode-active [data-editable-id]:hover {
              box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
              border-radius: 4px;
            }
            .edit-mode-active [data-editable-id]:focus {
              box-shadow: 0 0 0 3px #3b82f6;
              border-radius: 4px;
              background-color: rgba(59, 130, 246, 0.02);
            }
            .edit-mode-active [contenteditable]:focus {
              outline: none;
            }
          `}
        </style>
      )}
    </div>
  );
}

export function InlineEditorWrapper({ children }: InlineEditorWrapperProps) {
  return (
    <EditModeProvider>
      <EditorContent>{children}</EditorContent>
    </EditModeProvider>
  );
}
