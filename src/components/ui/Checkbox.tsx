import { useRef, useEffect } from 'react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function Checkbox({
  checked,
  onChange,
  indeterminate = false,
  disabled = false,
  className = '',
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className={`relative inline-flex items-center cursor-pointer select-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="sr-only peer"
      />
      <div
        className={`
          w-5 h-5 rounded-md border-2 flex items-center justify-center
          transition-all duration-200 ease-out
          peer-focus:ring-2 peer-focus:ring-purple-500/30 peer-focus:ring-offset-1 peer-focus:ring-offset-bg-surface
          peer-checked:border-transparent
          ${checked || indeterminate
            ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 border-transparent shadow-lg shadow-purple-500/30'
            : 'bg-white/5 border-white/20 hover:border-white/40 hover:bg-white/10'
          }
          ${disabled ? '' : 'cursor-pointer'}
        `}
      >
        {checked && !indeterminate && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 12 12"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="2,6 5,9 10,3" />
          </svg>
        )}
        {indeterminate && !checked && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 12 12"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="2" y1="6" x2="10" y2="6" />
          </svg>
        )}
      </div>
    </label>
  );
}
