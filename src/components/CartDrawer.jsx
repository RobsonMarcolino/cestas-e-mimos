import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from './Button';
import ImageWithLoader from './ImageWithLoader';

const CartDrawer = () => {
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    const [isSuccess, setIsSuccess] = React.useState(false);
    const [customerName, setCustomerName] = React.useState('');
    const [customerMessage, setCustomerMessage] = React.useState('');

    const handleCheckout = () => {
        if (cartItems.length === 0) return;

        const itemsList = cartItems.map(i =>
            `- ${i.quantity}x ${i.name} (R$ ${(i.price * i.quantity).toFixed(2)})`
        ).join('\n');

        const message = `*Novo Pedido - Cestas & Mimos* 🛍️\n\n` +
            (customerName ? `*Cliente:* ${customerName}\n` : '') +
            (customerMessage ? `*Mensagem do Cartão:* ${customerMessage}\n\n` : `\n`) +
            `*Itens do Carrinho:*\n${itemsList}\n\n` +
            `*Total: R$ ${cartTotal.toFixed(2)}*\n\n` +
            `Gostaria de finalizar este pedido!`;

        const encodedMessage = encodeURIComponent(message);

        setIsSuccess(true);

        setTimeout(() => {
            window.open(`https://wa.me/5531987581510?text=${encodedMessage}`, '_blank');
            // Optional: clear cart or close drawer after a delay
            // setIsCartOpen(false);
            // setIsSuccess(false);
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full md:max-w-md bg-white shadow-2xl z-[70] flex flex-col overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {isSuccess ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="h-full flex flex-col items-center justify-center p-8 text-center space-y-6 bg-gradient-to-br from-white to-primary/5"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                                        className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-4"
                                    >
                                        <motion.svg
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 0.8, delay: 0.5 }}
                                            className="w-16 h-16 text-green-500"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </motion.svg>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                    >
                                        <h2 className="text-3xl font-display text-gray-800 mb-2">Pedido Recebido!</h2>
                                        <p className="text-gray-500 text-lg">Estamos redirecionando você para o WhatsApp para finalizar...</p>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1 }}
                                        className="pt-8"
                                    >
                                        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto"></div>
                                    </motion.div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="cart-content"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col h-full"
                                >
                                    {/* Header */}
                                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#FFF0F5]/50">
                                        <div className="flex items-center gap-3">
                                            <ShoppingBag className="text-primary" />
                                            <h2 className="text-2xl font-display text-accent">Seu Carrinho</h2>
                                        </div>
                                        <button
                                            onClick={() => setIsCartOpen(false)}
                                            className="p-2 hover:bg-white rounded-full transition-colors text-gray-500 hover:text-red-500"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>

                                    {/* Items */}
                                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                        {cartItems.length === 0 ? (
                                            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                                                <ShoppingBag size={64} className="opacity-20" />
                                                <p className="text-lg">Seu carrinho está vazio</p>
                                                <Button variant="outline" onClick={() => setIsCartOpen(false)}>
                                                    Continuar Comprando
                                                </Button>
                                            </div>
                                        ) : (
                                            cartItems.map(item => (
                                                <motion.div
                                                    layout
                                                    key={item.id}
                                                    className="flex gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100"
                                                >
                                                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
                                                        <ImageWithLoader src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="flex-1 flex flex-col justify-between">
                                                        <div>
                                                            <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                                                            <p className="text-primary font-bold">R$ {item.price.toFixed(2)}</p>
                                                        </div>
                                                        <div className="flex justify-between items-center">
                                                            <div className="flex items-center gap-3 bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, -1)}
                                                                    className="p-1 hover:text-primary transition-colors disabled:opacity-30"
                                                                    disabled={item.quantity <= 1}
                                                                >
                                                                    <Minus size={14} />
                                                                </button>
                                                                <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, 1)}
                                                                    className="p-1 hover:text-primary transition-colors"
                                                                >
                                                                    <Plus size={14} />
                                                                </button>
                                                            </div>
                                                            <button
                                                                onClick={() => removeFromCart(item.id)}
                                                                className="text-gray-400 hover:text-red-500 transition-colors p-2"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))
                                        )}
                                    </div>

                                    {/* Footer */}
                                    {cartItems.length > 0 && (
                                        <div className="p-6 border-t border-gray-100 bg-white space-y-4">
                                            <div className="space-y-3">
                                                <label className="block text-sm font-medium text-gray-700">Seu Nome</label>
                                                <input
                                                    type="text"
                                                    value={customerName}
                                                    onChange={(e) => setCustomerName(e.target.value)}
                                                    placeholder="Digite seu nome"
                                                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                                />

                                                <label className="block text-sm font-medium text-gray-700">Mensagem do Cartão (Opcional)</label>
                                                <textarea
                                                    value={customerMessage}
                                                    onChange={(e) => setCustomerMessage(e.target.value)}
                                                    placeholder="Escreva uma mensagem carinhosa..."
                                                    rows={3}
                                                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                                />
                                            </div>

                                            <div className="flex justify-between items-center text-xl pt-2">
                                                <span className="text-gray-600">Total</span>
                                                <span className="font-display text-primary font-bold">R$ {cartTotal.toFixed(2)}</span>
                                            </div>
                                            <Button
                                                variant="primary"
                                                className="w-full py-4 text-lg shadow-xl shadow-primary/20"
                                                onClick={handleCheckout}
                                            >
                                                Finalizar Compra no WhatsApp
                                            </Button>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
