import React from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl'; // Added size prop
}

const Modal = ({ isOpen, onClose, title, children, size = 'md' }: ModalProps) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 animate-fade-in">
      <div className={cn(
        "relative w-full rounded-xl bg-surface p-6 shadow-lg transform transition-all duration-300 ease-out scale-95 opacity-0",
        isOpen && "scale-100 opacity-100",
        sizeClasses[size]
      )}>
        <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
          <h3 className="text-2xl font-semibold text-text">{title}</h3>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text transition-colors"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto pr-2"> {/* Added max-height and overflow for scrollable content */}
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
