// components/common/Button.tsx
import React, { type FC } from 'react';

type StyledButton = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'info';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
};

const StyledButton: FC<StyledButton> = ({
  children,
  onClick,
  type = 'button',
  variant = 'info',
  size = 'md',
  disabled = false,
  className,
}) => {
  const baseStyles = `cursor-pointer capitalize self-start inline-flex gap-1 rounded-sm transition-colors 
    duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2`;

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const variantStyles = {
    info: 'bg-secondary-500 text-white hover:bg-secondary-500/80 focus:ring-secondary-400 disabled:bg-secondary-400/70',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default StyledButton;
