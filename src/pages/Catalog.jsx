import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Catalog = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const categories = ['Todos', 'Jeans', 'Tops', 'Conjuntos', 'Shorts'];

  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-32 min-h-screen">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="animate-fade-in">
            <span className="text-gold font-bold tracking-[0.4em] text-[9px] uppercase block mb-4">Honey Boutique</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-4 leading-tight italic">Nossas <span className="text-gold">Coleções</span></h1>
            <p className="text-gray-400 font-light max-w-md">Descubra peças exclusivas desenhadas para elevar sua autoestima e realçar sua beleza natural.</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-gold transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Buscar no acervo..." 
                className="pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl focus:border-gold outline-none transition-all w-64 shadow-soft"
              />
            </div>
            <button className="flex items-center space-x-3 bg-white border border-gray-100 px-6 py-4 rounded-2xl hover:border-gold transition-all shadow-soft group">
              <Filter size={18} className="text-gray-400 group-hover:text-gold" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-brown-dark">Filtros</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
                activeCategory === cat 
                  ? 'bg-brown-dark text-white shadow-gold scale-105' 
                  : 'bg-white border border-gray-50 text-gray-400 hover:border-gold hover:text-gold shadow-soft'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sorting & Stats */}
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] mb-12 text-gray-400">
          <div className="flex items-center space-x-6">
            <button className="flex items-center hover:text-brown-dark transition-colors">
              Ordenar por: <span className="text-gold ml-2">Relevância</span> <ChevronDown size={14} className="ml-1" />
            </button>
          </div>
          <p>{filteredProducts.length} peças encontradas</p>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl italic text-gray-400">Nenhuma peça encontrada nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
