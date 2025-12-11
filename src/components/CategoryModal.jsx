import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import ImageWithLoader from './ImageWithLoader';
import { useCart } from '../context/CartContext';

const CategoryModal = ({ category, products, isOpen, onClose, onProductSelect }) => {
    const { addToCart, setIsCartOpen } = useCart();

    if (!isOpen) return null;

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
                        className="fixed inset-0 bg-black/40 z-[80] backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[90] flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col pointer-events-auto relative overflow-hidden">

                            {/* Header */}
                            <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center bg-[#FFF0F5]/30">
                                <div>
                                    <h2 className="text-2xl md:text-4xl font-display text-accent">{category}</h2>
                                    <p className="text-gray-500 mt-1">Escolha o presente ideal</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors shadow-sm"
                                >
                                    <X size={24} className="text-gray-500" />
                                </button>
                            </div>

                            {/* Content - Grid of Products */}
                            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                    {products.map((item) => (
                                        <Card key={item.id} className="group hover:-translate-y-2 transition-all duration-300 border-none shadow-md hover:shadow-xl bg-white flex flex-col">
                                            <div className="relative mb-4 overflow-hidden rounded-2xl aspect-square">
                                                <ImageWithLoader
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full shadow-md hover:bg-primary hover:text-white transition-colors z-10">
                                                    <Heart className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <div className="space-y-3 p-2 flex-1 flex flex-col">
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-xl font-bold text-gray-800 leading-tight line-clamp-2">{item.name}</h3>
                                                    <span className="font-display text-xl text-primary whitespace-nowrap">R$ {item.price}</span>
                                                </div>
                                                <p className="text-sm text-gray-500 line-clamp-2">{item.desc}</p>

                                                <div className="space-y-2 pt-2 mt-auto">
                                                    <Button
                                                        variant="outline"
                                                        onClick={() => onProductSelect(item)}
                                                        className="w-full flex items-center justify-center gap-2 text-sm py-2 border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                                                    >
                                                        Ver Detalhes
                                                    </Button>
                                                    <Button
                                                        variant="primary"
                                                        onClick={() => {
                                                            addToCart(item);
                                                            setIsCartOpen(true);
                                                        }}
                                                        className="w-full flex items-center justify-center gap-2 text-base py-2 shadow-lg shadow-primary/20"
                                                    >
                                                        <ShoppingBag className="w-4 h-4" />
                                                        Adicionar
                                                    </Button>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CategoryModal;
