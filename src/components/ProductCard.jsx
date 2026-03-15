import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/format';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -12 }}
      className="group relative flex flex-col bg-white overflow-hidden shadow-soft rounded-2xl transition-all duration-500 hover:shadow-gold"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4 glass px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-gold">
          {product.category}
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute inset-0 bg-brown-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center space-x-4">
          <button className="bg-white p-3.5 rounded-full text-brown-dark hover:bg-gold hover:text-white transition-all transform translate-y-6 group-hover:translate-y-0 duration-500">
            <Heart size={18} strokeWidth={1.5} />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="bg-gold p-3.5 rounded-full text-white hover:bg-brown-dark transition-all transform translate-y-6 group-hover:translate-y-0 duration-500 delay-100"
          >
            <Plus size={18} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Info Container */}
      <div className="p-6 flex flex-col items-center">
        <h3 className="text-base font-serif mb-2 group-hover:text-gold transition-colors text-center leading-tight">{product.name}</h3>
        <p className="text-sm font-semibold text-brown-light mb-5">{formatCurrency(product.price)}</p>
        
        <button className="w-full py-3.5 border border-gray-100 rounded-xl text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-gold hover:text-white transition-all duration-500 hover:border-gold">
          Garantir Meu Look
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
