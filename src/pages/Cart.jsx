import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  // Empty state for demo
  return (
    <div className="pt-40 pb-32">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif mb-4 italic">Seu Carrinho</h1>
          <div className="w-20 h-1 bg-gold mx-auto" />
        </div>

        {/* Empty Cart Simulation */}
        <div className="bg-white rounded-3xl p-12 md:p-20 text-center shadow-soft border border-gray-50 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-cream flex items-center justify-center text-gold mb-8">
            <ShoppingBag size={40} strokeWidth={1} />
          </div>
          <p className="text-2xl font-serif mb-4">Seu carrinho está vazio</p>
          <p className="text-gray-400 max-w-xs mx-auto mb-10 leading-relaxed">
            Parece que você ainda não escolheu seu look By Honey. Que tal dar uma olhada nas nossas coleções?
          </p>
          <Link 
            to="/catalog" 
            className="bg-brown-dark text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gold transition-all duration-300 flex items-center group"
          >
            Começar a Comprar
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
