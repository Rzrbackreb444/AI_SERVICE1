import React from 'react';
import { cn } from "@/lib/utils";

interface EnterpriseCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const EnterpriseCard: React.FC<EnterpriseCardProps> = ({
  children,
  className,
  padding = 'md',
  hover = true
}) => {
  const paddings = {
    sm: 'p-4',
    md: 'p-6', 
    lg: 'p-8'
  };

  return (
    <div
      className={cn(
        "bg-white border border-gray-200 rounded-lg",
        "shadow-sm",
        hover && "hover:shadow-md hover:border-gray-300 transition-all duration-200",
        paddings[padding],
        className
      )}
    >
      {children}
    </div>
  );
};

export default EnterpriseCard;