import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] md:h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1483181957632-8bda974cbc91?q=80&w=2000&auto=format&fit=crop" 
            alt="By Honey Hero"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-white/95 via-white/40 to-transparent" />
        </div>

        <div className="container relative z-10 grid lg:grid-cols-2 gap-8 md:gap-12 items-center px-6 md:px-12 pt-28 md:pt-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center md:items-start text-center md:text-left"
          >
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[8px] md:text-[10px] mb-6 bg-gold/5 px-4 py-1.5 rounded-full border border-gold/10">Edição Limitada • 2026</span>
            <h1 className="text-[2.6rem] md:text-7xl lg:text-8xl font-serif text-brown-dark mb-6 leading-[1.2] md:leading-[1.1]">
              A Essência do <span className="italic text-gold">Luxo</span> <br className="hidden md:block" /> em Cada Fibra
            </h1>
            <p className="text-sm md:text-lg text-brown-light max-w-lg mb-10 md:mb-12 leading-relaxed font-light">
              Não vendemos apenas roupas, entregamos a confiança de quem conhece seu poder. 
              Denim de alta performance e designs autorais que abraçam sua melhor versão.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/catalog" className="w-full sm:w-auto text-center bg-gold text-white px-10 md:px-12 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-brown-dark transition-all duration-500 shadow-gold flex items-center justify-center group animate-gold-pulse">
                Garantir Meu Look
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link to="/catalog" className="w-full sm:w-auto text-center bg-white/10 backdrop-blur-xl border border-brown-dark/10 px-10 md:px-12 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all duration-500 flex items-center justify-center">
                Lookbook 2026
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30 hidden md:flex"
        >
          <div className="w-[1px] h-12 bg-brown-dark" />
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 bg-white">
        <div className="container px-6">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-[9px] mb-3 block">Honey Selections</span>
              <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight italic">Drops em <span className="text-gold">Destaque</span></h2>
              <p className="text-gray-400 font-light">Nossa seleção manual das peças mais desejadas da semana. Qualidade premium By Honey para o seu guarda-roupa.</p>
            </div>
            <Link to="/catalog" className="text-[10px] font-bold uppercase tracking-widest text-gold hover:text-brown-dark transition-colors flex items-center group">
              Ver Toda Coleção <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Video/Story Section */}
      <section className="relative h-[65vh] md:h-[80vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2000&auto=format&fit=crop" 
          alt="Brand Experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brown-dark/40 flex items-center justify-center p-6 backdrop-blur-[1px]">
          <div className="text-center text-white max-w-3xl">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[9px] mb-8 block px-6 py-2 border border-gold/30 rounded-full inline-block">Nossa Herança</span>
            <h2 className="text-5xl md:text-8xl font-serif mb-10 italic leading-tight">Moda que conta histórias</h2>
            <p className="text-base md:text-xl mb-12 opacity-80 font-light leading-relaxed max-w-2xl mx-auto">
              Cada costura é um compromisso com a sua elegância. Na By Honey, acreditamos que a moda é a linguagem da sua alma.
            </p>
            <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-14 py-6 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-gold hover:border-gold transition-all duration-700">
              Conheça Nossa História
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof / IG Feed Simulator */}
      <section className="py-24 md:py-32 bg-[#F9F7F3]">
        <div className="container text-center mb-20 px-6">
          <span className="text-gold font-bold tracking-[0.4em] uppercase text-[9px] mb-4 block">Instagram @by_honeystore</span>
          <h2 className="text-3xl md:text-6xl font-serif mb-6 italic">Elas Usam <span className="text-gold">By Honey</span></h2>
          <p className="text-gray-400 mt-4 text-xs md:text-sm max-w-lg mx-auto font-light">Inspire-se nos looks de quem já vive a experiência Honey.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 px-3 md:px-6">
          {[
            "1483985988355-763728e1935b",
            "1523381294911-3e0f93a1270c",
            "1525507119028-ed4c629a60a3",
            "1487222477894-8943e31ef7b2",
            "1556906781-9a412961c28c",
            "1515886657613-9f3515b0c78f"
          ].map((id, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="aspect-[3/4] relative overflow-hidden group rounded-[1.5rem] md:rounded-[2.5rem] shadow-soft"
            >
              <img 
                src={`https://images.unsplash.com/photo-${id}?q=80&w=600&auto=format&fit=crop`} 
                alt="Social Feed"
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-md border border-white/30">
                  <Instagram className="text-white" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-40 bg-brown-dark text-white relative overflow-hidden">
        <div className="absolute -top-48 -right-48 w-96 h-96 bg-gold/10 rounded-full blur-[120px]" />
        
        <div className="container max-w-4xl text-center relative z-10 px-6">
          <h2 className="text-4xl md:text-7xl font-serif mb-10 leading-[1.15]">Deseja um Ajuste <br /><span className="text-gold italic">Personalizado?</span></h2>
          <p className="text-base md:text-xl opacity-60 mb-14 font-light max-w-2xl mx-auto leading-relaxed">
            Nossas consultoras estão prontas para te ajudar com tamanhos, medidas e composições de looks exclusivos via WhatsApp.
          </p>
          <a 
            href="https://wa.me/5538999198893" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-5 bg-[#25D366] text-white px-10 md:px-16 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-500 hover:scale-[1.05]"
          >
            <MessageCircle fill="white" size={24} />
            <span className="text-lg">Falar com Consultora VIP</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
