import React from 'react';
import { cn } from "@/lib/utils";

interface EnterpriseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const EnterpriseButton: React.FC<EnterpriseButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) => {
  const baseStyles = "font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 border-0",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500 border border-gray-200",
    outline: "bg-transparent text-blue-600 hover:bg-blue-50 focus:ring-blue-500 border border-blue-600",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-500 border-0"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm h-9",
    md: "px-6 py-3 text-base h-11", 
    lg: "px-8 py-4 text-lg h-14"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        "rounded-md",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default EnterpriseButton;