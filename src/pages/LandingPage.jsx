import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import ImageWithLoader from '../components/ImageWithLoader';
import { ShoppingBag, Star, Heart } from 'lucide-react';

// Import images
import heroImage from '../assets/CestaOriginal.png';
import cesta2 from '../assets/Cesta2.png';
import cesta3 from '../assets/Cesta3.png';
import cesta4 from '../assets/Cesta4.png';
import iconeCafe from '../assets/IconeCafé.png';
import iconeCesta from '../assets/IconeCesta.png';
import iconeRomantico from '../assets/iconeRomantico.png';

import { useCart } from '../context/CartContext';

import ProductModal from '../components/ProductModal';
import CategoryModal from '../components/CategoryModal';

const LandingPage = () => {
    const { addToCart, setIsCartOpen } = useCart();
    const [selectedProduct, setSelectedProduct] = React.useState(null);
    const [selectedCategory, setSelectedCategory] = React.useState(null);

    const featuredBaskets = [
        { id: 1, name: 'Cesta Café da Manhã', price: 189, image: cesta2, desc: 'Pães artesanais, frutas frescas, suco natural, café premium, geleia caseira, manteiga de fazenda, bolo de laranja, iogurte natural, granola artesanal' },
        { id: 2, name: 'Cesta Happy Hour', price: 249, image: cesta3, desc: 'Cervejas artesanais (2 un), mix de castanhas nobres, salame italiano, queijo brie, queijo gouda, azeitonas temperadas, torradinhas finas, patê de ervas' },
        { id: 3, name: 'Cesta Romântica', price: 299, image: cesta4, desc: 'Vinho tinto reservado, caixa de bombons finos, morangos frescos, uvas sem semente, queijo parmesão capa preta, taças de cristal (2 un), vela aromática' },
    ];

    // Mock data for categories - extending featured baskets
    const categoryProducts = {
        "Café da Manhã": [
            featuredBaskets[0],
            { id: 4, name: 'Café Simples', price: 129, image: cesta2, desc: 'Pães, café, leite, frutas e bolo.' },
            { id: 5, name: 'Café Premium', price: 259, image: cesta2, desc: 'Itens importados, queijos finos e espumante.' },
            { id: 6, name: 'Café Fit', price: 159, image: cesta2, desc: 'Produtos integrais, frutas, iogurte e granola.' },
        ],
        "Romântico": [
            featuredBaskets[2],
            { id: 7, name: 'Noite de Queijos e Vinhos', price: 329, image: cesta4, desc: 'Seleção de queijos, vinho tinto e pães.' },
            { id: 8, name: 'Chocolate e Amor', price: 199, image: cesta4, desc: 'Muitos chocolates, ursinho de pelúcia e flores.' },
        ],
        "Todas as Cestas": [
            ...featuredBaskets,
            { id: 9, name: 'Cesta de Frutas', price: 149, image: cesta3, desc: 'Seleção das melhores frutas da estação.' },
            { id: 10, name: 'Cesta de Chocolates', price: 179, image: cesta3, desc: 'Mix de chocolates nacionais e importados.' },
        ]
    };

    const handleCategoryClick = (categoryName) => {
        const products = categoryProducts[categoryName] || featuredBaskets;
        setSelectedCategory({ name: categoryName, products });
    };

    return (
        <div className="space-y-24 pb-20">
            <ProductModal
                product={selectedProduct}
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />

            <CategoryModal
                isOpen={!!selectedCategory}
                onClose={() => setSelectedCategory(null)}
                category={selectedCategory?.name}
                products={selectedCategory?.products || []}
                onProductSelect={(product) => {
                    // Close category modal and open product modal? 
                    // Or keep category modal open? Let's keep it open but show product details on top or replace.
                    // For simplicity, let's close category and open product, or just open product on top (z-index handles it).
                    setSelectedProduct(product);
                }}
            />

            {/* Hero Section */}
            <section className="relative flex flex-col md:flex-row items-center justify-between gap-16 pt-10">
                {/* Decorative Blob */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-primary/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none animate-float"></div>

                <div className="flex-1 space-y-8 relative">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-block px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full text-accent text-lg font-medium shadow-sm border border-white/50"
                    >
                        🎁 Presenteie com carinho
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-8xl font-display text-accent leading-[1.1]"
                    >
                        Cestas que <br />
                        <span className="text-primary relative inline-block">
                            Encantam!
                            <svg className="absolute -bottom-2 left-0 w-full h-4 text-secondary -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-2xl text-gray-600 max-w-lg leading-relaxed"
                    >
                        Crie momentos inesquecíveis com nossas cestas personalizadas.
                        Do café da manhã ao happy hour, temos a opção perfeita para você.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4"
                    >
                        <a href="#baskets" className="w-full sm:w-auto">
                            <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-4 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all">Ver Cestas</Button>
                        </a>
                        <Link to="/build" className="w-full sm:w-auto">
                            <Button variant="secondary" className="w-full sm:w-auto text-lg px-8 py-4 bg-white shadow-lg hover:shadow-xl transition-all">Monte a Sua</Button>
                        </Link>
                    </motion.div>
                </div>

                <div className="flex-1 relative flex justify-center">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl transform scale-90 -z-10 animate-float-delayed"></div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: [0, -20, 0]
                        }}
                        transition={{
                            duration: 0.5,
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        className="relative z-10 w-full max-w-xl h-auto"
                    >
                        <ImageWithLoader
                            src={heroImage}
                            alt="Cesta de Presente"
                            className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Page Divider - SVG Wave */}
            <div className="w-full relative z-20 pointer-events-none">
                <svg className="w-full h-auto text-white" viewBox="0 0 1440 320" fill="currentColor" preserveAspectRatio="none">
                    <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            {/* Categories Section */}
            <section className="bg-white relative z-30 -mt-12 md:-mt-32 lg:-mt-48 pb-20 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16 pt-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-display text-accent mb-4"
                        >
                            Explore por Categoria
                        </motion.h2>
                        <p className="text-xl text-gray-500">Encontre o presente perfeito para cada momento</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8 md:gap-20">
                        {[
                            { img: iconeCafe, label: "Café da Manhã", delay: 0 },
                            { img: iconeRomantico, label: "Romântico", delay: 0.1 },
                            { img: iconeCesta, label: "Todas as Cestas", delay: 0.2 }
                        ].map((cat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: cat.delay }}
                                onClick={() => handleCategoryClick(cat.label)}
                                className="flex flex-col items-center gap-4 group cursor-pointer"
                            >
                                <div className="w-32 h-32 bg-gray-50 rounded-full shadow-lg flex items-center justify-center group-hover:scale-110 group-hover:bg-white transition-all duration-300 border-4 border-white group-hover:border-primary/30 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="w-16 h-16 relative z-10">
                                        <ImageWithLoader src={cat.img} alt={cat.label} className="w-full h-full object-contain" />
                                    </div>
                                </div>
                                <span className="font-display text-xl text-gray-700 group-hover:text-primary transition-colors">{cat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Baskets Section - Wrapped in a "Modal"/Card style container */}
            <section id="baskets" className="scroll-mt-32 relative pt-20">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-sm -skew-y-3 transform origin-top-left scale-110 -z-10 rounded-[3rem]"></div>

                <div className="bg-white/60 backdrop-blur-md rounded-[2rem] md:rounded-[3rem] p-6 md:p-20 shadow-xl border border-white/50">
                    <div className="text-center mb-10 md:mb-16 space-y-4">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display text-accent">Nossas Favoritas</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">As cestas mais amadas pelos nossos clientes, preparadas com todo amor.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {featuredBaskets.map((item) => (
                            <Card key={item.id} className="group hover:-translate-y-3 transition-all duration-500 border-none shadow-lg hover:shadow-2xl bg-white flex flex-col">
                                <div className="relative mb-6 overflow-hidden rounded-3xl aspect-square">
                                    <ImageWithLoader
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <button className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur rounded-full shadow-md hover:bg-primary hover:text-white transition-colors z-10">
                                        <Heart className="w-6 h-6" />
                                    </button>
                                </div>
                                <div className="space-y-5 p-2 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-2xl font-bold text-gray-800 leading-tight">{item.name}</h3>
                                        <span className="font-display text-2xl text-primary whitespace-nowrap">R$ {item.price}</span>
                                    </div>

                                    <div className="space-y-3 pt-4">
                                        <Button
                                            variant="outline"
                                            onClick={() => setSelectedProduct(item)}
                                            className="w-full flex items-center justify-center gap-2 text-base py-3 border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                                        >
                                            Ver Detalhes
                                        </Button>
                                        <Button
                                            variant="primary"
                                            onClick={() => {
                                                addToCart(item);
                                                setIsCartOpen(true);
                                            }}
                                            className="w-full flex items-center justify-center gap-3 text-lg py-3 shadow-lg shadow-primary/20"
                                        >
                                            <ShoppingBag className="w-5 h-5" />
                                            Adicionar
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="container mx-auto px-4 relative z-30">
                <div className="bg-white/60 backdrop-blur-md rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 shadow-xl border border-white/50 text-center space-y-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl lg:text-6xl font-display text-accent leading-tight"
                    >
                        Sobre Nós
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-600 leading-relaxed"
                    >
                        Somos apaixonados por criar momentos especiais. Cada cesta é montada com carinho e dedicação,
                        selecionando os melhores produtos para surpreender quem você ama.
                    </motion.p>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
