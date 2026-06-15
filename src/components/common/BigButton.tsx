import React from 'react';
import { cn } from '@/lib/utils';

interface BigButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'default' | 'lg';
  fullWidth?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
}

const BigButton: React.FC<BigButtonProps> = ({
  children,
  variant = 'primary',
  size = 'default',
  fullWidth = false,
  onClick,
  disabled = false,
  icon,
  className,
  type = 'button',
}) => {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    danger: 'btn-danger',
  }[variant];

  const sizeClass = size === 'lg' ? 'btn-lg' : '';
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        variantClass,
        sizeClass,
        widthClass,
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        className,
      )}
    >
      {icon && <span className="text-2xl">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default BigButton;
