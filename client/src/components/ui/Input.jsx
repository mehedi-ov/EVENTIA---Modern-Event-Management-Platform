import React from 'react';

const Input = React.forwardRef(({ className = '', type = 'text', ...props }, ref) => {
  return (
    <input
      type={type}
      className={`
        flex h-10 w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-400 transition-all duration-300
        file:border-0 file:bg-transparent file:text-sm file:font-medium
        focus:outline-none focus:border-gold-accent/50 focus:ring-2 focus:ring-gold-accent/20 focus:bg-white/10
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };