import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, maxWidth = 'max-w-2xl', children }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity" onClick={onClose} />
      <div className={`relative w-full ${maxWidth} bg-white rounded-[4rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col`}>
        <div className="p-10 border-b border-gray-100 flex justify-between items-center bg-white z-10">
          <h3 className="text-3xl font-black tracking-tighter">{title}</h3>
          <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-2xl transition-all">
            <X size={24} />
          </button>
        </div>
        <div className="p-10 overflow-y-auto no-scrollbar max-h-[85vh]">{children}</div>
      </div>
    </div>
  );
};

export default Modal;