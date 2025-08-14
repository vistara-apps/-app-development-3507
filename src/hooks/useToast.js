import { useState, useCallback } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, options = {}) => {
    const id = Date.now().toString();
    const toast = {
      id,
      message,
      variant: options.variant || 'info',
      duration: options.duration !== undefined ? options.duration : 3000,
    };
    
    setToasts(prevToasts => [...prevToasts, toast]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  return {
    toasts,
    addToast,
    removeToast,
    clearToasts,
    // Convenience methods
    success: (message, options) => addToast(message, { variant: 'success', ...options }),
    error: (message, options) => addToast(message, { variant: 'error', ...options }),
    warning: (message, options) => addToast(message, { variant: 'warning', ...options }),
    info: (message, options) => addToast(message, { variant: 'info', ...options }),
  };
}

