import React from 'react';
import clsx from 'clsx';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || (label ? `input-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
    
    return (
      <div className={clsx('input-group', className)}>
        {label && <label htmlFor={inputId} className="input-group__label">{label}</label>}
        <input
          id={inputId}
          ref={ref}
          className={clsx('input-group__field', { 'input-group__field--error': error })}
          {...props}
        />
        {error && <span className="input-group__error">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
