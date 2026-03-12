import React, { forwardRef } from 'react';
import { cn } from '../lib/utils';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, required, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1">
          {label}
          {required && <span className="text-error">*</span>}
        </label>
        <input
          ref={ref}
          {...props}
          className={cn(
            "w-full px-4 py-2.5 rounded-xl border bg-white outline-none transition-all text-sm",
            error 
              ? "border-error focus:ring-2 focus:ring-error/20 focus:border-error" 
              : "border-black/10 focus:ring-2 focus:ring-primary/20 focus:border-primary",
            className
          )}
        />
        {error && <span className="text-xs text-error mt-1">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  ({ label, required, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1">
          {label}
          {required && <span className="text-error">*</span>}
        </label>
        <textarea
          ref={ref}
          {...props}
          className={cn(
            "w-full p-4 rounded-xl border bg-white outline-none transition-all text-sm min-h-[100px]",
            error 
              ? "border-error focus:ring-2 focus:ring-error/20 focus:border-error" 
              : "border-black/10 focus:ring-2 focus:ring-primary/20 focus:border-primary",
            className
          )}
        />
        {error && <span className="text-xs text-error mt-1">{error}</span>}
      </div>
    );
  }
);

TextAreaField.displayName = 'TextAreaField';
