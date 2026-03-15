import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Menu, X, User, ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Coleções', path: '/catalog' },
    { name: 'Sobre', path: '/about' },
    { name: 'Contato', path: '/contact' }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled 
            ? 'py-2 bg-white/90 backdrop-blur-xl border-b border-gold/10 shadow-sm' 
            : 'py-4 md:py-8 bg-transparent'
        }`}
      >
        <div className="container flex items-center justify-between px-4 md:px-10">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brown-dark"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>

          {/* Logo - Image Reverted as Requested */}
          <Link to="/" className="flex flex-col items-center group relative">
            <div className={`transition-all duration-700 ${isScrolled ? 'h-10 w-10 md:h-12 md:w-12' : 'h-16 w-16 md:h-24 md:w-24'}`}>
              <img 
                src="/images/logo.jpg" 
                alt="By Honey Logo" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <span className={`text-[6px] md:text-[8px] font-bold uppercase tracking-[0.4em] transition-all duration-700 text-brown-dark ${isScrolled ? 'opacity-0 h-0' : 'opacity-40 mt-1 md:mt-2'}`}>
              Premium Luxury Boutique
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-brown-dark hover:text-gold transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3 md:space-x-5">
            <button className="p-2 text-brown-dark hover:text-gold transition-colors hidden sm:block">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="p-2 text-brown-dark hover:text-gold transition-colors relative">
              <Heart size={20} strokeWidth={1.5} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full border border-white" />
            </button>
            <Link to="/cart" className="p-2 text-brown-dark hover:text-gold transition-colors relative">
              <ShoppingCart size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <img src="/images/logo.jpg" alt="Logo" className="h-12 w-12 object-contain" />
              <button 
                className="text-brown-dark p-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col space-y-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    to={link.path}
                    className="text-4xl font-serif text-brown-dark hover:text-gold transition-colors italic"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto pt-10 border-t border-gray-100 flex items-center justify-between">
              <div className="flex space-x-6 text-gold">
                <Instagram size={24} />
                <MessageCircle size={24} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-30">By Honey • 2026</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
