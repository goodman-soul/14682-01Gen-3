import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className, onClick, hoverable = true, style }) => {
  return (
    <div
      onClick={onClick}
      style={style}
      className={cn(
        'card',
        hoverable ? 'cursor-pointer' : '',
        onClick ? 'hover:shadow-card-hover hover:-translate-y-0.5' : '',
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Card;
