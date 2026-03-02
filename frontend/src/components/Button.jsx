import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  icon: Icon,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  const baseClasses = `
    rounded-xl2 
    flex items-center justify-center gap-2 
    font-medium
    transition-all duration-200
    focus:outline-none
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const variantClasses = {
    primary: `
      bg-cream text-earth
      shadow-[-3px_-3px_8px_rgba(244,241,226,1),_3px_3px_8px_rgba(81,50,41,0.15)]
      hover:shadow-[-1px_-1px_4px_rgba(244,241,226,1),_1px_1px_4px_rgba(81,50,41,0.2),inset_-2px_-2px_4px_rgba(244,241,226,0.8),inset_2px_2px_4px_rgba(81,50,41,0.1)]
      hover:text-earth/80
      active:shadow-[inset_-2px_-2px_4px_rgba(244,241,226,0.8),inset_2px_2px_4px_rgba(81,50,41,0.2)]
    `,
    secondary: `
      bg-sky text-earth
      shadow-[-3px_-3px_8px_rgba(216,235,249,1),_3px_3px_8px_rgba(81,50,41,0.15)]
      hover:shadow-[-1px_-1px_4px_rgba(216,235,249,1),_1px_1px_4px_rgba(81,50,41,0.2),inset_-2px_-2px_4px_rgba(216,235,249,0.8),inset_2px_2px_4px_rgba(81,50,41,0.1)]
      hover:text-earth/80
      active:shadow-[inset_-2px_-2px_4px_rgba(216,235,249,0.8),inset_2px_2px_4px_rgba(81,50,41,0.2)]
    `,
    accent: `
      bg-bay text-earth
      shadow-[-3px_-3px_8px_rgba(252,230,183,1),_3px_3px_8px_rgba(81,50,41,0.15)]
      hover:shadow-[-1px_-1px_4px_rgba(252,230,183,1),_1px_1px_4px_rgba(81,50,41,0.2),inset_-2px_-2px_4px_rgba(252,230,183,0.8),inset_2px_2px_4px_rgba(81,50,41,0.1)]
      hover:text-earth/80
      active:shadow-[inset_-2px_-2px_4px_rgba(252,230,183,0.8),inset_2px_2px_4px_rgba(81,50,41,0.2)]
    `,
    sage: `
      bg-sage text-earth
      shadow-[-3px_-3px_8px_rgba(215,212,177,1),_3px_3px_8px_rgba(81,50,41,0.15)]
      hover:shadow-[-1px_-1px_4px_rgba(215,212,177,1),_1px_1px_4px_rgba(81,50,41,0.2),inset_-2px_-2px_4px_rgba(215,212,177,0.8),inset_2px_2px_4px_rgba(81,50,41,0.1)]
      hover:text-earth/80
      active:shadow-[inset_-2px_-2px_4px_rgba(215,212,177,0.8),inset_2px_2px_4px_rgba(81,50,41,0.2)]
    `,
    danger: `
      bg-bay text-earth
      shadow-[-3px_-3px_8px_rgba(252,230,183,1),_3px_3px_8px_rgba(81,50,41,0.15)]
      hover:shadow-[-1px_-1px_4px_rgba(252,230,183,1),_1px_1px_4px_rgba(81,50,41,0.2),inset_-2px_-2px_4px_rgba(252,230,183,0.8),inset_2px_2px_4px_rgba(81,50,41,0.1)]
      hover:text-red-600
      active:shadow-[inset_-2px_-2px_4px_rgba(252,230,183,0.8),inset_2px_2px_4px_rgba(81,50,41,0.2)]
    `,
    ghost: `
      bg-transparent text-earth border border-earth/20
      hover:bg-cream/50
      hover:shadow-[-1px_-1px_4px_rgba(244,241,226,0.5),_1px_1px_4px_rgba(81,50,41,0.1)]
    `,
  };

  const classes = `
    ${baseClasses}
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
};

export default Button;