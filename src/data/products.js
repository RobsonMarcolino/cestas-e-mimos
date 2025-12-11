import caixaKraft from '../assets/CaixaKraft.png';
import caixaRustica from '../assets/CaixaRustica.png';
import caixaVime from '../assets/CaixaVine.png';

export const boxes = [
    {
        id: 'box-kraft',
        name: 'Caixa Kraft',
        price: 15.00,
        image: caixaKraft,
        description: 'Caixa rústica e elegante, perfeita para qualquer ocasião.'
    },
    {
        id: 'crate-wood',
        name: 'Caixote de Madeira',
        price: 25.00,
        image: caixaRustica,
        description: 'Charme e durabilidade, ideal para cestas de café da manhã.'
    },
    {
        id: 'tray-wicker',
        name: 'Bandeja de Vime',
        price: 35.00,
        image: caixaVime,
        description: 'Clássica e sofisticada, ótima para piqueniques.'
    }
];

export const items = {
    chocolates: [
        { id: 'choc-ferrero', name: 'Ferrero Rocher (8 un)', price: 22.00, image: 'https://m.media-amazon.com/images/I/71hC-hVjM2L._AC_SL1500_.jpg' },
        { id: 'choc-lindt', name: 'Lindt Lindor', price: 35.00, image: 'https://m.media-amazon.com/images/I/61Zt-y-1xXL._AC_SL1000_.jpg' },
        { id: 'choc-bar', name: 'Barra Artesanal', price: 18.00, image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=400&q=80' },
    ],
    drinks: [
        { id: 'wine-red', name: 'Vinho Tinto Suave', price: 45.00, image: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=400&q=80' },
        { id: 'juice-grape', name: 'Suco de Uva Integral', price: 15.00, image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=400&q=80' },
        { id: 'beer-craft', name: 'Cerveja Artesanal', price: 12.00, image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=400&q=80' },
    ],
    savory: [
        { id: 'toast', name: 'Torradas Especiais', price: 10.00, image: 'https://images.unsplash.com/photo-1584776293029-4bd749a88300?auto=format&fit=crop&w=400&q=80' },
        { id: 'cheese-brie', name: 'Queijo Brie', price: 28.00, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=400&q=80' },
        { id: 'nuts', name: 'Mix de Castanhas', price: 15.00, image: 'https://images.unsplash.com/photo-1536591375315-1988d6960545?auto=format&fit=crop&w=400&q=80' },
    ],
    flowers: [
        { id: 'rose-red', name: 'Rosa Vermelha', price: 12.00, image: 'https://images.unsplash.com/photo-1568515387631-8b650bbcdb58?auto=format&fit=crop&w=400&q=80' },
        { id: 'sunflower', name: 'Girassol', price: 15.00, image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=80' },
    ]
};
