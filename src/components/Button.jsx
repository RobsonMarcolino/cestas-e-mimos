import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg active:scale-95";

    const variants = {
        primary: "bg-primary text-white hover:bg-[#ffb3c1]",
        secondary: "bg-secondary text-accent hover:bg-[#ebdcc9]",
        outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
