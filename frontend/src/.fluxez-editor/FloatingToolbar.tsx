import React, { useState, useEffect, useRef } from 'react';
import { useEditMode } from './EditModeContext';

interface FloatingToolbarProps {
  targetElement: HTMLElement | null;
}

const fontSizes = [
  { label: 'XS', value: '0.75rem' },
  { label: 'Small', value: '0.875rem' },
  { label: 'Base', value: '1rem' },
  { label: 'Large', value: '1.125rem' },
  { label: 'XL', value: '1.25rem' },
  { label: '2XL', value: '1.5rem' },
  { label: '3XL', value: '1.875rem' },
  { label: '4XL', value: '2.25rem' },
  { label: '5XL', value: '3rem' },
  { label: '6XL', value: '3.75rem' },
  { label: '7XL', value: '4.5rem' },
];

const fontWeights = [
  { label: 'Thin', value: '100' },
  { label: 'Light', value: '300' },
  { label: 'Normal', value: '400' },
  { label: 'Medium', value: '500' },
  { label: 'Semibold', value: '600' },
  { label: 'Bold', value: '700' },
  { label: 'Extrabold', value: '800' },
];

const fontFamilies = [
  { label: 'Sans-serif', value: 'ui-sans-serif, system-ui, sans-serif' },
  { label: 'Serif', value: 'ui-serif, Georgia, serif' },
  { label: 'Mono', value: 'ui-monospace, monospace' },
];

const colors = [
  { label: 'primary-foreground', value: '#ffffff' },
  { label: 'foreground', value: '#000000' },
  { label: 'muted-foreground', value: '#6b7280' },
  { label: 'primary', value: '#3b82f6' },
  { label: 'secondary', value: '#6366f1' },
  { label: 'accent', value: '#8b5cf6' },
  { label: 'destructive', value: '#ef4444' },
  { label: 'success', value: '#22c55e' },
  { label: 'warning', value: '#f59e0b' },
];

export function FloatingToolbar({ targetElement }: FloatingToolbarProps) {
  const { isEditMode, updateContent, updateStyles } = useEditMode();
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isPositioned, setIsPositioned] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState('Base');
  const [currentFontWeight, setCurrentFontWeight] = useState('Normal');
  const [currentFontFamily, setCurrentFontFamily] = useState('Sans-serif');
  const [currentColor, setCurrentColor] = useState('foreground');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!targetElement || !isEditMode) {
      setIsPositioned(false);
      return;
    }

    // Reset positioned state when target changes
    setIsPositioned(false);
    setShowDeleteConfirm(false);

    const updatePosition = () => {
      const rect = targetElement.getBoundingClientRect();
      const toolbarWidth = 300;
      const toolbarHeight = 450; // Approximate height of toolbar

      // Calculate available space
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;

      // Position below if enough space, otherwise above
      let top;
      if (spaceBelow >= toolbarHeight + 20) {
        // Position below
        top = rect.bottom + window.scrollY + 15;
      } else if (spaceAbove >= toolbarHeight + 20) {
        // Position above
        top = rect.top + window.scrollY - toolbarHeight - 15;
      } else {
        // Not enough space, position at top of viewport with scroll
        top = window.scrollY + 10;
      }

      const left = rect.left + window.scrollX + (rect.width / 2) - (toolbarWidth / 2);

      // Ensure it stays within viewport horizontally
      const adjustedLeft = Math.max(10, Math.min(left, viewportWidth - toolbarWidth - 10));

      setPosition({ top: Math.max(10, top), left: adjustedLeft });

      // Read current styles
      const computedStyle = window.getComputedStyle(targetElement);
      const fontSize = computedStyle.fontSize;
      const fontWeight = computedStyle.fontWeight;
      const fontFamily = computedStyle.fontFamily;

      // Match to our options
      const sizeMatch = fontSizes.find(s => s.value === fontSize);
      if (sizeMatch) setCurrentFontSize(sizeMatch.label);

      const weightMatch = fontWeights.find(w => w.value === fontWeight);
      if (weightMatch) setCurrentFontWeight(weightMatch.label);

      const familyMatch = fontFamilies.find(f => fontFamily.includes(f.value.split(',')[0]));
      if (familyMatch) setCurrentFontFamily(familyMatch.label);

      // Mark as positioned after a frame to ensure smooth rendering
      requestAnimationFrame(() => {
        setIsPositioned(true);
      });
    };

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(updatePosition);
  }, [targetElement, isEditMode]);

  const applyStyle = (property: string, value: string) => {
    if (!targetElement) return;
    (targetElement.style as any)[property] = value;

    // Track the style change
    const id = targetElement.getAttribute('data-editable-id');
    if (id) {
      updateStyles(id, { [property]: value });
    }
  };

  const handleFontSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const size = fontSizes.find(s => s.label === e.target.value);
    if (size) {
      applyStyle('fontSize', size.value);
      setCurrentFontSize(size.label);
    }
  };

  const handleFontWeightChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const weight = fontWeights.find(w => w.label === e.target.value);
    if (weight) {
      applyStyle('fontWeight', weight.value);
      setCurrentFontWeight(weight.label);
    }
  };

  const handleFontFamilyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const family = fontFamilies.find(f => f.label === e.target.value);
    if (family) {
      applyStyle('fontFamily', family.value);
      setCurrentFontFamily(family.label);
    }
  };

  const handleColorChange = (color: typeof colors[0]) => {
    applyStyle('color', color.value);
    setCurrentColor(color.label);
  };

  const handleTextAlign = (align: string) => {
    applyStyle('textAlign', align);
  };

  if (!targetElement || !isEditMode) return null;

  const tagName = targetElement.tagName.toLowerCase();

  return (
    <>
      {/* Hide scrollbar for webkit browsers */}
      <style dangerouslySetInnerHTML={{ __html: '[data-toolbar="floating"]::-webkit-scrollbar { display: none; }' }} />

      {/* Element Tag Badge */}
      <div
        data-toolbar="tag"
        style={{
          position: 'fixed',
          zIndex: 9999,
          top: targetElement.getBoundingClientRect().top + window.scrollY - 35,
          left: targetElement.getBoundingClientRect().left + window.scrollX,
          opacity: isPositioned ? 1 : 0,
          transition: 'opacity 0.15s ease-in-out'
        }}
      >
        <span style={{
          backgroundColor: '#2563eb',
          color: 'white',
          fontSize: '0.75rem',
          fontWeight: '500',
          padding: '0.25rem 0.5rem',
          borderRadius: '0.25rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          display: 'inline-block'
        }}>
          {tagName}
        </span>
      </div>

      {/* Main Toolbar Panel */}
      <div
        ref={toolbarRef}
        data-toolbar="floating"
        style={{
          position: 'fixed',
          zIndex: 9999,
          backgroundColor: '#1e1e1e',
          color: 'white',
          borderRadius: '0.75rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          width: '300px',
          maxHeight: 'calc(100vh - 100px)',
          overflowY: 'auto',
          top: position.top,
          left: position.left,
          opacity: isPositioned ? 1 : 0,
          transition: 'opacity 0.15s ease-in-out',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {/* Header with delete button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.75rem 1rem',
          borderBottom: '1px solid #374151'
        }}>
          <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#d1d5db' }}>
            Edit Element
          </span>
          {!showDeleteConfirm ? (
            <button
              type="button"
              onMouseDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
                console.log('Delete button clicked');
                setShowDeleteConfirm(true);
              }}
              style={{
                padding: '0.375rem 0.75rem',
                borderRadius: '0.5rem',
                backgroundColor: '#dc2626',
                border: 'none',
                cursor: 'pointer',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
              title="Delete element"
            >
              <svg style={{ width: '0.875rem', height: '0.875rem', pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#fca5a5' }}>Delete this?</span>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  console.log('Confirm Yes clicked');
                  if (targetElement) {
                    const id = targetElement.getAttribute('data-editable-id');
                    const originalText = targetElement.getAttribute('data-original-text') || '';
                    targetElement.style.display = 'none';
                    if (id) {
                      updateStyles(id, { display: 'none' });
                      updateContent(id, '<!-- DELETED -->');
                    }
                  }
                  setShowDeleteConfirm(false);
                }}
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#dc2626',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: '500'
                }}
              >
                Yes
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  console.log('Confirm No clicked');
                  setShowDeleteConfirm(false);
                }}
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#4b5563',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: '500'
                }}
              >
                No
              </button>
            </div>
          )}
        </div>

        {/* Style Controls */}
        <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Font Size */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Font size</label>
            <div style={{ position: 'relative' }}>
              <select
                value={currentFontSize}
                onChange={handleFontSizeChange}
                style={{
                  backgroundColor: '#374151',
                  color: 'white',
                  fontSize: '0.875rem',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 2rem 0.5rem 0.75rem',
                  width: '140px',
                  outline: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                }}
              >
                {fontSizes.map((size) => (
                  <option key={size.label} value={size.label}>{size.label}</option>
                ))}
              </select>
              <svg style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', width: '1rem', height: '1rem', color: '#9ca3af', pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Font Weight */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Font weight</label>
            <div style={{ position: 'relative' }}>
              <select
                value={currentFontWeight}
                onChange={handleFontWeightChange}
                style={{
                  backgroundColor: '#374151',
                  color: 'white',
                  fontSize: '0.875rem',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 2rem 0.5rem 0.75rem',
                  width: '140px',
                  outline: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                }}
              >
                {fontWeights.map((weight) => (
                  <option key={weight.label} value={weight.label}>{weight.label}</option>
                ))}
              </select>
              <svg style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', width: '1rem', height: '1rem', color: '#9ca3af', pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Font Family */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Font family</label>
            <div style={{ position: 'relative' }}>
              <select
                value={currentFontFamily}
                onChange={handleFontFamilyChange}
                style={{
                  backgroundColor: '#374151',
                  color: 'white',
                  fontSize: '0.875rem',
                  borderRadius: '0.5rem',
                  padding: '0.5rem 2rem 0.5rem 0.75rem',
                  width: '140px',
                  outline: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                }}
              >
                {fontFamilies.map((family) => (
                  <option key={family.label} value={family.label}>{family.label}</option>
                ))}
              </select>
              <svg style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', width: '1rem', height: '1rem', color: '#9ca3af', pointerEvents: 'none' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Color */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Color</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#374151',
              borderRadius: '0.5rem',
              padding: '0.5rem 0.75rem',
              width: '140px'
            }}>
              <div
                style={{
                  width: '1rem',
                  height: '1rem',
                  borderRadius: '0.25rem',
                  border: '1px solid #6b7280',
                  backgroundColor: colors.find(c => c.label === currentColor)?.value || '#000'
                }}
              />
              <span style={{ fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{currentColor}</span>
            </div>
          </div>

          {/* Color Picker Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: '0.375rem' }}>
            {colors.map((color) => (
              <button
                key={color.label}
                onClick={() => handleColorChange(color)}
                style={{
                  width: '1.5rem',
                  height: '1.5rem',
                  borderRadius: '0.25rem',
                  border: currentColor === color.label ? '2px solid #60a5fa' : '1px solid #4b5563',
                  backgroundColor: color.value,
                  cursor: 'pointer',
                  transform: currentColor === color.label ? 'scale(1.1)' : 'scale(1)',
                  transition: 'all 0.15s ease'
                }}
                title={color.label}
              />
            ))}
          </div>

          {/* Text Align */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Text align</label>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              <button
                onClick={() => handleTextAlign('left')}
                style={{ padding: '0.5rem', backgroundColor: '#374151', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', color: 'white' }}
                title="Align left"
              >
                <svg style={{ width: '1rem', height: '1rem' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v2H3V3zm0 4h12v2H3V7zm0 4h18v2H3v-2zm0 4h12v2H3v-2z"/>
                </svg>
              </button>
              <button
                onClick={() => handleTextAlign('center')}
                style={{ padding: '0.5rem', backgroundColor: '#374151', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', color: 'white' }}
                title="Align center"
              >
                <svg style={{ width: '1rem', height: '1rem' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v2H3V3zm3 4h12v2H6V7zm-3 4h18v2H3v-2zm3 4h12v2H6v-2z"/>
                </svg>
              </button>
              <button
                onClick={() => handleTextAlign('right')}
                style={{ padding: '0.5rem', backgroundColor: '#374151', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', color: 'white' }}
                title="Align right"
              >
                <svg style={{ width: '1rem', height: '1rem' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v2H3V3zm6 4h12v2H9V7zm-6 4h18v2H3v-2zm6 4h12v2H9v-2z"/>
                </svg>
              </button>
              <button
                onClick={() => handleTextAlign('justify')}
                style={{ padding: '0.5rem', backgroundColor: '#374151', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', color: 'white' }}
                title="Justify"
              >
                <svg style={{ width: '1rem', height: '1rem' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Section */}
        <div style={{ borderTop: '1px solid #374151' }}>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem 1rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Advanced</span>
            <svg
              style={{
                width: '1rem',
                height: '1rem',
                color: '#9ca3af',
                transform: showAdvanced ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease'
              }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          {showAdvanced && (
            <div style={{ padding: '0 1rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Letter spacing</label>
                <input
                  type="number"
                  defaultValue="0"
                  style={{
                    backgroundColor: '#374151',
                    color: 'white',
                    fontSize: '0.875rem',
                    borderRadius: '0.25rem',
                    padding: '0.25rem 0.5rem',
                    width: '5rem',
                    outline: 'none',
                    border: 'none'
                  }}
                  onChange={(e) => applyStyle('letterSpacing', e.target.value + 'px')}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <label style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Line height</label>
                <input
                  type="number"
                  step="0.1"
                  defaultValue="1.5"
                  style={{
                    backgroundColor: '#374151',
                    color: 'white',
                    fontSize: '0.875rem',
                    borderRadius: '0.25rem',
                    padding: '0.25rem 0.5rem',
                    width: '5rem',
                    outline: 'none',
                    border: 'none'
                  }}
                  onChange={(e) => applyStyle('lineHeight', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
