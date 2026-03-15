import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Heart, ShoppingBag, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/format';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) return <div className="pt-40 text-center font-serif text-2xl italic">Peça não encontrada no acervo.</div>;

  return (
    <div className="pt-32 pb-32">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="mb-12 flex items-center text-[9px] font-bold uppercase tracking-[0.3em] text-gray-400">
          <Link to="/" className="hover:text-gold transition-colors">Início</Link>
          <span className="mx-3 opacity-30">/</span>
          <Link to="/catalog" className="hover:text-gold transition-colors">Coleções</Link>
          <span className="mx-3 opacity-30">/</span>
          <span className="text-brown-dark">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Product Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-white shadow-soft"
            >
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-gold cursor-pointer transition-all duration-300">
                   <img src={product.image} className="w-full h-full object-cover opacity-60 hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div className="animate-fade-in">
                <span className="text-gold font-bold tracking-[0.4em] text-[9px] uppercase block mb-3">{product.category} • Premium Selection</span>
                <h1 className="text-4xl md:text-6xl font-serif mb-4 leading-tight">{product.name}</h1>
                <div className="flex items-center space-x-1.5 text-gold">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-3">(124 avaliações verificadas)</span>
                </div>
              </div>
              <button className="p-5 rounded-full border border-gray-100 hover:bg-gold hover:text-white transition-all duration-500 shadow-soft">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            <p className="text-3xl font-medium mb-10 text-brown-dark">{formatCurrency(product.price)}</p>
            
            <p className="text-gray-500 leading-loose mb-12 pb-12 border-b border-gray-100 font-light text-lg">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Escolha seu tamanho</span>
                <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold underline underline-offset-4 decoration-1">Tabela de Medidas VIP</button>
              </div>
              <div className="flex flex-wrap gap-4">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-16 h-16 flex items-center justify-center rounded-2xl border text-sm font-bold transition-all duration-500 ${
                      selectedSize === size 
                        ? 'border-gold bg-gold text-white shadow-gold scale-105' 
                        : 'border-gray-100 hover:border-gold text-gray-400 hover:text-brown-dark'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <div className="flex items-center justify-between border border-gray-100 rounded-2xl px-6 py-4 sm:w-40 bg-white">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-2xl font-light hover:text-gold transition-colors">-</button>
                <span className="font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-2xl font-light hover:text-gold transition-colors">+</button>
              </div>
              <button className="flex-1 bg-brown-dark text-white py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold transition-all duration-500 flex items-center justify-center space-x-4 shadow-xl hover:shadow-gold animate-gold-pulse">
                <ShoppingBag size={18} />
                <span>Garantir Meu Look Honey</span>
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Entrega Express</p>
                  <p className="text-[9px] text-gray-400 font-medium">Todo o Brasil</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                  <RotateCcw size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Troca Exclusiva</p>
                  <p className="text-[9px] text-gray-400 font-medium">Satisfação Garantida</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Pagamento Seguro</p>
                  <p className="text-[9px] text-gray-400 font-medium">Boutique Protegida</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
