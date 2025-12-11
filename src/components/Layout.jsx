import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AboutModal from './AboutModal';
import CartDrawer from './CartDrawer';
import { useCart } from '../context/CartContext';

const Layout = ({ children }) => {
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-background font-sans text-gray-800">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FFF0F5]/90 backdrop-blur-md shadow-sm border-b border-primary/20">
                <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                            <span className="font-display text-2xl pt-1">C</span>
                        </div>
                        <h1 className="text-3xl font-display text-accent tracking-wide group-hover:text-primary transition-colors">Cestas & Mimos</h1>
                    </Link>

                    <div className="hidden md:flex gap-10 font-display text-xl text-gray-600 items-center">
                        <Link to="/" className="hover:text-primary hover:scale-105 transition-all">Início</Link>
                        <a href="#baskets" className="hover:text-primary hover:scale-105 transition-all">Cestas</a>
                        <Link to="/build" className="hover:text-primary hover:scale-105 transition-all">Monte a Sua</Link>
                        <button onClick={() => setIsAboutOpen(true)} className="hover:text-primary hover:scale-105 transition-all">Sobre Nós</button>
                        <a href="#contact" className="hover:text-primary hover:scale-105 transition-all">Contato</a>
                    </div>

                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="p-3 hover:bg-white rounded-full relative transition-colors shadow-sm group"
                        >
                            <ShoppingBag className="w-7 h-7 text-accent group-hover:text-primary transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-[#FFF0F5] animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 hover:bg-white rounded-full transition-colors relative z-50"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-8 h-8 text-accent" />
                            ) : (
                                <Menu className="w-8 h-8 text-accent" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                        >
                            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                                <Link
                                    to="/"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-gray-600 hover:text-primary py-2 border-b border-gray-50"
                                >
                                    Início
                                </Link>
                                <a
                                    href="#baskets"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-gray-600 hover:text-primary py-2 border-b border-gray-50"
                                >
                                    Cestas
                                </a>
                                <Link
                                    to="/build"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-gray-600 hover:text-primary py-2 border-b border-gray-50"
                                >
                                    Monte a Sua
                                </Link>
                                <button
                                    onClick={() => {
                                        setIsAboutOpen(true);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="text-lg font-medium text-gray-600 hover:text-primary py-2 border-b border-gray-50 text-left"
                                >
                                    Sobre Nós
                                </button>
                                <a
                                    href="#contact"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-gray-600 hover:text-primary py-2"
                                >
                                    Contato
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Main Content */}
            <main className="pt-20 pb-12 px-4 container mx-auto">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-white pt-20 pb-10 mt-20 border-t border-primary/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                        {/* Brand Column */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-md">
                                    <span className="font-display text-2xl pt-1">C</span>
                                </div>
                                <h2 className="text-3xl font-display text-accent">Cestas & Mimos</h2>
                            </div>
                            <p className="text-gray-500 leading-relaxed">
                                Transformando sentimentos em presentes inesquecíveis.
                                Cestas personalizadas para todas as ocasiões.
                            </p>
                            <div className="flex gap-4">
                                {/* Social Icons */}
                                <a href="#" className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                    <span className="sr-only">Instagram</span>
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.407-.06 4.123-.06h.08c2.643 0 2.987.012 4.043.06 1.064.049 1.791.218 2.427.465zm-1.6 4.37a1.882 1.882 0 100 3.765 1.882 1.882 0 000-3.765zm0 1.568a.314.314 0 110 .628.314.314 0 010-.628zm-4.37 1.882a4.37 4.37 0 100 8.74 4.37 4.37 0 000-8.74zm0 1.568a2.802 2.802 0 110 5.604 2.802 2.802 0 010-5.604z" clipRule="evenodd" /></svg>
                                </a>
                                <a href="https://wa.me/5531987581510" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                    <span className="sr-only">WhatsApp</span>
                                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-6 text-lg">Links Rápidos</h3>
                            <ul className="space-y-4">
                                <li><Link to="/" className="text-gray-500 hover:text-primary transition-colors">Início</Link></li>
                                <li><a href="#baskets" className="text-gray-500 hover:text-primary transition-colors">Nossas Cestas</a></li>
                                <li><Link to="/build" className="text-gray-500 hover:text-primary transition-colors">Monte a Sua</Link></li>
                                <li><button onClick={() => setIsAboutOpen(true)} className="text-gray-500 hover:text-primary transition-colors">Sobre Nós</button></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-6 text-lg">Contato</h3>
                            <ul className="space-y-4 text-gray-500">
                                <li>(31) 98758-1510</li>
                                <li>contato@cestasemimos.com.br</li>
                                <li>Belo Horizonte, MG</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © 2025 Cestas & Mimos. Feito com ❤️ para você.
                        </p>
                        <div className="flex gap-6 text-sm text-gray-400">
                            <a href="#" className="hover:text-primary transition-colors">Termos de Uso</a>
                            <a href="#" className="hover:text-primary transition-colors">Privacidade</a>
                        </div>
                    </div>
                </div>
            </footer>

            <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
            <CartDrawer />

            {/* Floating WhatsApp Button - Moved to Left */}
            <a
                href="https://wa.me/5531987581510?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20as%20cestas."
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
            >
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap ml-0 group-hover:ml-3 font-bold">
                    Fale Conosco
                </span>
            </a>

            {/* Back to Top Button */}
            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={scrollToTop}
                        className="fixed bottom-6 right-6 z-40 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/90 hover:scale-110 hover:shadow-xl transition-all duration-300"
                    >
                        <ChevronUp className="w-6 h-6" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Layout;
