import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-40 pb-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop" 
              alt="By Honey Team" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <div className="flex flex-col">
            <span className="text-gold font-bold tracking-[0.5em] uppercase text-xs mb-4">Nossa Essência</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Onde a Moda encontra a <span className="text-gold">Doçura</span></h1>
            <p className="text-lg text-gray-500 mb-6 leading-relaxed">
              Fundada com o propósito de transformar a autoestima feminina, a By Honey nasceu da paixão pelo jeans perfeito e pela sofisticação atemporal.
            </p>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed">
              Cada peça do nosso catálogo é selecionada cuidadosamente, garantindo não apenas um visual impecável, mas o conforto e a durabilidade que a mulher moderna exige. Nossa missão é fazer você se sentir doce, poderosa e única.
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-10 border-t border-gray-100">
              <div>
                <h4 className="text-3xl font-serif text-gold mb-2">100%</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Qualidade Premium</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-gold mb-2">Brazil</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Entrega Nacional</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
