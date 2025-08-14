import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const VARIANTS = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-success/10',
    borderColor: 'border-success/30',
    textColor: 'text-success',
  },
  error: {
    icon: AlertCircle,
    bgColor: 'bg-error/10',
    borderColor: 'border-error/30',
    textColor: 'text-error',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-warning/10',
    borderColor: 'border-warning/30',
    textColor: 'text-warning',
  },
  info: {
    icon: Info,
    bgColor: 'bg-primary/10',
    borderColor: 'border-primary/30',
    textColor: 'text-primary',
  },
};

export function Toast({ 
  message, 
  variant = 'info', 
  duration = 3000, 
  onClose 
}) {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    if (duration !== Infinity) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onClose?.();
        }, 300); // Wait for fade out animation
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);
  
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300); // Wait for fade out animation
  };
  
  const { icon: Icon, bgColor, borderColor, textColor } = VARIANTS[variant] || VARIANTS.info;
  
  return (
    <div 
      className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 max-w-xs w-full px-4 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      role="alert"
      aria-live="assertive"
    >
      <div className={`rounded-lg shadow-popover border ${borderColor} ${bgColor} p-3 flex items-start`}>
        <Icon className={`h-5 w-5 ${textColor} flex-shrink-0 mr-2 mt-0.5`} />
        <div className="flex-1 text-sm text-white">
          {message}
        </div>
        <button 
          onClick={handleClose}
          className="ml-2 text-gray-400 hover:text-white flex-shrink-0"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 flex flex-col items-center space-y-2 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto max-w-xs w-full px-4">
          <Toast
            message={toast.message}
            variant={toast.variant}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        </div>
      ))}
    </div>
  );
}

