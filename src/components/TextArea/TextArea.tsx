import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import './TextArea.css';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  autoResize?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, error, id, autoResize = false, ...props }, ref) => {
    const internalRef = useRef<HTMLTextAreaElement>(null);
    const textareaRef = (ref as any) || internalRef;
    const inputId = id || (label ? `textarea-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
    
    useEffect(() => {
      if (autoResize && textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      }
    }, [props.value, autoResize, textareaRef]);

    return (
      <div className={clsx('textarea-group', className)}>
        {label && <label htmlFor={inputId} className="textarea-group__label">{label}</label>}
        <textarea
          id={inputId}
          ref={textareaRef}
          className={clsx('textarea-group__field', { 'textarea-group__field--error': error })}
          {...props}
        />
        {error && <span className="textarea-group__error">{error}</span>}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';
