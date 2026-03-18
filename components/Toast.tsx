'use client';

import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'error' | 'success' | 'info';
  onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor =
    type === 'error'
      ? 'bg-terminal-error/20 border-terminal-error'
      : type === 'success'
        ? 'bg-terminal-success/20 border-terminal-success'
        : 'bg-terminal-warning/20 border-terminal-warning';

  const textColor =
    type === 'error'
      ? 'text-terminal-error'
      : type === 'success'
        ? 'text-terminal-success'
        : 'text-terminal-warning';

  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-3 rounded border ${bgColor} ${textColor} text-sm z-50 max-w-sm`}
    >
      {message}
    </div>
  );
}
