import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, ShoppingBag, Gift, Package, Coffee, Trash2, User, MessageSquare, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ImageWithLoader from '../components/ImageWithLoader';
import { boxes, items } from '../data/products';
import { useCart } from '../context/CartContext';

const BuilderPage = () => {
    const { addToCart, setIsCartOpen } = useCart();
    // Initialize state from localStorage if available
    const [step, setStep] = useState(() => JSON.parse(localStorage.getItem('builder_step')) || 1);
    const [selectedBox, setSelectedBox] = useState(() => JSON.parse(localStorage.getItem('builder_box')) || null);
    const [selectedItems, setSelectedItems] = useState(() => JSON.parse(localStorage.getItem('builder_items')) || []);

    // Persist state changes
    useEffect(() => { localStorage.setItem('builder_step', JSON.stringify(step)); }, [step]);
    useEffect(() => { localStorage.setItem('builder_box', JSON.stringify(selectedBox)); }, [selectedBox]);
    useEffect(() => { localStorage.setItem('builder_items', JSON.stringify(selectedItems)); }, [selectedItems]);

    const toggleItem = (item) => {
        if (selectedItems.find(i => i.id === item.id)) {
            setSelectedItems(selectedItems.filter(i => i.id !== item.id));
        } else {
            setSelectedItems([...selectedItems, item]);
        }
    };

    const removeItem = (itemId) => {
        setSelectedItems(selectedItems.filter(i => i.id !== itemId));
    };

    const totalPrice = (selectedBox?.price || 0) + selectedItems.reduce((acc, item) => acc + item.price, 0);

    const handleFinish = () => {
        const customBasket = {
            id: `custom-${Date.now()}`,
            name: `Cesta Personalizada (${selectedBox.name})`,
            price: totalPrice,
            image: selectedBox.image,
            quantity: 1,
            description: `Base: ${selectedBox.name}\nItens: ${selectedItems.map(i => i.name).join(', ')}`
        };

        addToCart(customBasket);
        setIsCartOpen(true);

        // Clear builder storage
        localStorage.removeItem('builder_step');
        localStorage.removeItem('builder_box');
        localStorage.removeItem('builder_items');

        // Reset state
        setStep(1);
        setSelectedBox(null);
        setSelectedItems([]);
    };

    const steps = [
        { id: 1, title: 'Escolha a Base', icon: Package },
        { id: 2, title: 'Adicione Itens', icon: Coffee },
        { id: 3, title: 'Revisão', icon: Gift },
    ];

    return (
        <div className="min-h-screen pt-24 pb-32 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header & Progress */}
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-display text-accent mb-4"
                    >
                        Monte sua Cesta
                    </motion.h1>
                    <p className="text-gray-500 text-lg mb-8">Crie um presente único em 3 passos simples</p>

                    {/* Custom Stepper */}
                    <div className="flex justify-center items-center gap-4 md:gap-8 mb-12">
                        {steps.map((s, idx) => (
                            <div key={s.id} className="flex items-center">
                                <div className={`flex flex-col items-center gap-2 ${step >= s.id ? 'text-primary' : 'text-gray-300'}`}>
                                    <motion.div
                                        whileScale={{ scale: step === s.id ? 1.1 : 1 }}
                                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${step >= s.id ? 'border-primary bg-primary/10' : 'border-gray-200 bg-white'}`}
                                    >
                                        <s.icon className="w-6 h-6" />
                                    </motion.div>
                                    <span className="font-medium text-sm hidden md:block">{s.title}</span>
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`w-12 md:w-24 h-1 mx-2 md:mx-4 rounded-full transition-colors duration-300 ${step > s.id ? 'bg-primary' : 'bg-gray-200'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="bg-white/60 backdrop-blur-md rounded-[2rem] p-4 md:p-10 shadow-xl border border-white/50 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="space-y-8"
                            >
                                <div className="text-center mb-8">
                                    <h2 className="text-2xl font-bold text-gray-700">Comece escolhendo a embalagem</h2>
                                    <p className="text-gray-500">Selecione a base perfeita para o seu presente</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {boxes.map(box => (
                                        <motion.div
                                            key={box.id}
                                            whileHover={{ y: -8, scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setSelectedBox(box)}
                                            className={`cursor-pointer group relative`}
                                        >
                                            <Card className={`h-full !p-0 overflow-hidden border-2 transition-all duration-300 ${selectedBox?.id === box.id ? 'border-primary ring-4 ring-primary/20 shadow-2xl' : 'border-transparent hover:border-primary/30'}`}>
                                                <div className="relative h-56 overflow-hidden">
                                                    <ImageWithLoader src={box.image} alt={box.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    {selectedBox?.id === box.id && (
                                                        <motion.div
                                                            initial={{ opacity: 0 }}
                                                            animate={{ opacity: 1 }}
                                                            className="absolute inset-0 bg-primary/20 flex items-center justify-center backdrop-blur-[2px]"
                                                        >
                                                            <motion.div
                                                                initial={{ scale: 0 }}
                                                                animate={{ scale: 1, rotate: 360 }}
                                                                className="bg-white text-primary p-3 rounded-full shadow-lg"
                                                            >
                                                                <Check className="w-8 h-8" />
                                                            </motion.div>
                                                        </motion.div>
                                                    )}
                                                </div>
                                                <div className="p-6">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-bold text-xl text-gray-800">{box.name}</h3>
                                                        <span className="text-primary font-display text-xl">R$ {box.price.toFixed(2)}</span>
                                                    </div>
                                                    <p className="text-gray-500 leading-relaxed">{box.description}</p>
                                                </div>
                                            </Card>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="space-y-10"
                            >
                                <div className="text-center mb-8">
                                    <h2 className="text-2xl font-bold text-gray-700">Recheie com carinho</h2>
                                    <p className="text-gray-500">Adicione quantos itens desejar à sua cesta</p>
                                </div>

                                {Object.entries(items).map(([category, categoryItems]) => (
                                    <div key={category} className="bg-white/50 rounded-3xl p-6 md:p-8">
                                        <h3 className="text-2xl font-display text-accent mb-6 capitalize flex items-center gap-3">
                                            {category === 'savory' ? '🥐 Salgados' : category === 'drinks' ? '🍷 Bebidas' : category === 'flowers' ? '🌹 Flores' : '🍫 Chocolates'}
                                        </h3>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                            {categoryItems.map(item => {
                                                const isSelected = selectedItems.find(i => i.id === item.id);
                                                return (
                                                    <motion.div
                                                        key={item.id}
                                                        whileHover={{ y: -5 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => toggleItem(item)}
                                                        className={`cursor-pointer relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 border-2 ${isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-transparent'}`}
                                                    >
                                                        <div className="h-32 overflow-hidden">
                                                            <ImageWithLoader src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="p-4">
                                                            <p className="font-medium text-gray-800 truncate">{item.name}</p>
                                                            <p className="text-primary font-bold mt-1">R$ {item.price.toFixed(2)}</p>
                                                        </div>
                                                        <AnimatePresence>
                                                            {isSelected && (
                                                                <motion.div
                                                                    initial={{ scale: 0 }}
                                                                    animate={{ scale: 1 }}
                                                                    exit={{ scale: 0 }}
                                                                    className="absolute top-2 right-2 bg-primary text-white p-1.5 rounded-full shadow-lg"
                                                                >
                                                                    <Check size={14} strokeWidth={3} />
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
                            >
                                {/* Order Summary */}
                                <div className="space-y-6">
                                    <div className="text-left">
                                        <h2 className="text-2xl font-bold text-gray-700 mb-2">Resumo do Pedido</h2>
                                        <p className="text-gray-500">Confira os itens selecionados</p>
                                    </div>

                                    <Card className="bg-white shadow-xl border-none overflow-hidden">
                                        <div className="bg-accent/5 p-6 border-b border-accent/10">
                                            <div className="flex items-center gap-6">
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md">
                                                    <ImageWithLoader src={selectedBox.image} alt={selectedBox.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <h3 className="font-display text-xl text-accent">{selectedBox.name}</h3>
                                                    <p className="text-gray-500 text-sm">Base da cesta</p>
                                                </div>
                                                <div className="ml-auto">
                                                    <span className="font-bold text-lg text-primary">R$ {selectedBox.price.toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-6 space-y-4">
                                            <h4 className="font-bold text-gray-700 mb-2">Itens Adicionados ({selectedItems.length})</h4>
                                            <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                                                <AnimatePresence mode="popLayout">
                                                    {selectedItems.map(item => (
                                                        <motion.div
                                                            key={item.id}
                                                            layout
                                                            initial={{ opacity: 0, x: -20 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            exit={{ opacity: 0, x: 20 }}
                                                            className="flex justify-between items-center p-3 bg-gray-50 rounded-xl group"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-10 h-10 rounded-lg overflow-hidden">
                                                                    <ImageWithLoader src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                                </div>
                                                                <span className="font-medium text-gray-700">{item.name}</span>
                                                            </div>
                                                            <div className="flex items-center gap-4">
                                                                <span className="font-bold text-gray-600">R$ {item.price.toFixed(2)}</span>
                                                                <button
                                                                    onClick={() => removeItem(item.id)}
                                                                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                                                    title="Remover item"
                                                                >
                                                                    <Trash2 size={18} />
                                                                </button>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </AnimatePresence>
                                                {selectedItems.length === 0 && (
                                                    <p className="text-center text-gray-400 py-4 italic">Nenhum item adicional selecionado</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 p-6 border-t flex justify-between items-center">
                                            <span className="text-xl text-gray-600">Total Estimado</span>
                                            <motion.span
                                                key={totalPrice}
                                                initial={{ scale: 1.2, color: '#FFC1CC' }}
                                                animate={{ scale: 1, color: '#FFC1CC' }}
                                                className="text-3xl font-display text-primary"
                                            >
                                                R$ {totalPrice.toFixed(2)}
                                            </motion.span>
                                        </div>
                                    </Card>
                                </div>

                                <div className="bg-white/50 rounded-3xl p-8 text-center space-y-6">
                                    <h3 className="text-2xl font-display text-accent">Tudo pronto?</h3>
                                    <p className="text-gray-500">
                                        Sua cesta personalizada está pronta para ser adicionada ao carrinho.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Floating Bottom Bar */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-6 left-4 right-4 z-40"
            >
                <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-xl rounded-full shadow-2xl border border-white/50 p-3 px-6 md:p-4 md:px-8 flex justify-between items-center">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Total</span>
                        <motion.span
                            key={totalPrice}
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            className="text-2xl font-display text-primary"
                        >
                            R$ {totalPrice.toFixed(2)}
                        </motion.span>
                    </div>

                    <div className="flex gap-4">
                        {step > 1 && (
                            <Button variant="outline" onClick={() => setStep(step - 1)} className="rounded-full w-12 h-12 !p-0 flex items-center justify-center border-2">
                                <ChevronLeft className="w-6 h-6" />
                            </Button>
                        )}
                        {step < 3 ? (
                            <Button
                                variant="primary"
                                onClick={() => setStep(step + 1)}
                                disabled={step === 1 && !selectedBox}
                                className="rounded-full px-6 py-2 md:px-8 md:py-3 flex items-center gap-2 shadow-lg shadow-primary/20 text-sm md:text-base"
                            >
                                Próximo <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                            </Button>
                        ) : (
                            <Button
                                variant="primary"
                                onClick={handleFinish}
                                className="rounded-full px-6 py-2 md:px-8 md:py-3 flex items-center gap-2 shadow-lg shadow-primary/20 text-sm md:text-base"
                            >
                                <span className="hidden sm:inline">Adicionar ao Carrinho</span>
                                <span className="sm:hidden">Adicionar</span>
                                <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
                            </Button>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default BuilderPage;
