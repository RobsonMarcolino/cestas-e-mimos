import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Check } from 'lucide-react';
import Button from './Button';
import ImageWithLoader from './ImageWithLoader';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, isOpen, onClose }) => {
    const { addToCart } = useCart();

    if (!isOpen || !product) return null;

    // Convert description to list items if it contains commas
    const items = product.desc.split(',').map(item => item.trim());

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[110] flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white rounded-[2rem] shadow-2xl w-full md:max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row pointer-events-auto relative">

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-gray-100 transition-colors z-10"
                            >
                                <X size={24} className="text-gray-500" />
                            </button>

                            {/* Image Section */}
                            <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-auto bg-gray-50 relative shrink-0">
                                <ImageWithLoader
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Content Section */}
                            <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col overflow-y-auto">
                                <div className="mb-6">
                                    <h2 className="text-2xl md:text-4xl font-display text-accent mb-2">{product.name}</h2>
                                    <span className="text-xl md:text-2xl font-bold text-primary">R$ {product.price.toFixed(2)}</span>
                                </div>

                                <div className="space-y-6 flex-1">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800 mb-3">O que vem na cesta:</h3>
                                        <ul className="space-y-3">
                                            {items.map((item, index) => (
                                                <li key={index} className="flex items-start gap-3 text-gray-600 text-sm md:text-base">
                                                    <div className="mt-1 min-w-[20px]">
                                                        <Check size={16} className="text-primary" />
                                                    </div>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-100">
                                    <Button
                                        variant="primary"
                                        onClick={() => {
                                            addToCart(product);
                                            onClose();
                                        }}
                                        className="w-full flex items-center justify-center gap-3 text-lg py-4 shadow-xl shadow-primary/20"
                                    >
                                        <ShoppingBag className="w-5 h-5" />
                                        Adicionar ao Carrinho
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ProductModal;
