import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { Search } from 'lucide-react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  showSearchIcon?: boolean;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, icon, showSearchIcon, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-text-secondary mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {(icon || showSearchIcon) && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary">
              {showSearchIcon ? <Search size={18} /> : icon}
            </span>
          )}
          <input
            ref={ref}
            className={`
              w-full bg-bg-surface-variant border border-white/10 rounded-glass
              px-4 py-3 text-sm text-text-primary placeholder-text-tertiary
              transition-all duration-300
              focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
              disabled:opacity-50 disabled:cursor-not-allowed
              ${(icon || showSearchIcon) ? 'pl-11' : ''}
              ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

TextField.displayName = 'TextField';

export default TextField;
