import React from 'react';
import { motion } from 'framer-motion';
import { Check, AlertCircle, X, Info } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
    const variants = {
        initial: { opacity: 0, x: 50, scale: 0.9 },
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: 20, scale: 0.9 }
    };

    const styles = {
        success: {
            bg: 'bg-white',
            border: 'border-green-100',
            icon: <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center"><Check size={14} className="text-green-600" strokeWidth={3} /></div>,
            text: 'text-gray-800'
        },
        error: {
            bg: 'bg-white',
            border: 'border-red-100',
            icon: <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center"><AlertCircle size={14} className="text-red-600" strokeWidth={3} /></div>,
            text: 'text-gray-800'
        },
        info: {
            bg: 'bg-white',
            border: 'border-blue-100',
            icon: <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center"><Info size={14} className="text-blue-600" strokeWidth={3} /></div>,
            text: 'text-gray-800'
        }
    };

    const style = styles[type] || styles.success;

    return (
        <motion.div
            layout
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`pointer-events-auto min-w-[300px] max-w-md p-4 rounded-2xl shadow-xl shadow-gray-200/50 border ${style.border} ${style.bg} flex items-center gap-3 backdrop-blur-sm`}
        >
            {style.icon}
            <p className={`flex-1 font-medium ${style.text} text-sm`}>{message}</p>
            <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            >
                <X size={14} />
            </button>
        </motion.div>
    );
};

export default Toast;
