import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
  const baseClasses = 'glass-card rounded-xl p-6';
  const hoverClasses = hover ? 'hover:shadow-xl hover:-translate-y-1' : '';
  
  return (
    <div 
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
