import React from 'react';

const Button = React.forwardRef(({ 
  className = '', 
  variant = 'default', 
  size = 'default', 
  asChild = false, 
  ...props 
}, ref) => {
  
  const baseClasses = 'inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  
  const variants = {
    default: 'bg-gold-accent text-dark-bg hover:bg-gold-accent/90 shadow-lg hover:shadow-gold-glow',
    neon: 'bg-neon-cyan text-dark-bg hover:bg-neon-cyan/90 shadow-lg hover:shadow-neon-glow',
    outline: 'border border-gold-accent/50 text-gold-accent hover:bg-gold-accent/10 hover:shadow-gold-glow',
    ghost: 'text-gray-300 hover:text-gold-accent hover:bg-white/5',
    glass: 'glass-bg text-white hover:glass-bg-gold hover:shadow-glow',
  };

  const sizes = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 rounded-lg px-3',
    lg: 'h-12 rounded-xl px-8',
    icon: 'h-10 w-10',
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button
      className={classes}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = 'Button';

export { Button };