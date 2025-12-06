import { useState } from 'react';

function Input({ 
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  icon,
  className = '',
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  const baseInputClasses = `
    w-full px-4 py-3 bg-[#1a1a26] border rounded-lg text-white
    placeholder:text-zinc-500 transition-all duration-200
    focus:outline-none
    ${icon ? 'pl-12' : ''}
    ${error ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-purple-500'}
    ${className}
  `;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
            {icon}
          </div>
        )}
        {type === 'textarea' ? (
          <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`${baseInputClasses} min-h-[120px] resize-y`}
            {...props}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={baseInputClasses}
            {...props}
          />
        )}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export default Input;
