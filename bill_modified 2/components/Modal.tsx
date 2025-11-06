
import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300" 
            aria-modal="true" 
            role="dialog"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-md m-4 relative transform transition-all duration-300 scale-95"
                onClick={e => e.stopPropagation()}
            >
                {title && (
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-2xl font-bold text-brand-dark">{title}</h2>
                        <button 
                            onClick={onClose} 
                            className="text-gray-400 hover:text-gray-800 transition-colors rounded-full p-1 -mt-2 -mr-2" 
                            aria-label="Close modal"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                )}
                <div>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
