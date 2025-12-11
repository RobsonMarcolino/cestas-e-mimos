import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

const NotFoundPage = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
            <div className="bg-red-50 p-6 rounded-full mb-6">
                <AlertCircle className="w-16 h-16 text-red-400" />
            </div>
            <h1 className="text-4xl md:text-6xl font-display text-accent mb-4">Ops! Página não encontrada</h1>
            <p className="text-xl text-gray-500 max-w-md mb-8">
                Parece que você se perdeu no caminho. A página que você está procurando não existe ou foi movida.
            </p>
            <Link to="/">
                <Button variant="primary" className="flex items-center gap-2 px-8 py-3 shadow-lg shadow-primary/20">
                    <Home className="w-5 h-5" />
                    Voltar para o Início
                </Button>
            </Link>
        </div>
    );
};

export default NotFoundPage;
