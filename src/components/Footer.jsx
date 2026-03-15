import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="flex flex-col">
            <Link to="/" className="flex flex-col mb-8">
              <span className="text-2xl font-serif tracking-widest text-gold uppercase">By Honey</span>
              <span className="text-[10px] tracking-[0.3em] font-light -mt-1 uppercase text-brown-light">Premium Boutique</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-8">
              Elevando o conceito de moda feminina com peças exclusivas e qualidade impecável. Sinta a doçura e a sofisticação da By Honey.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gold hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8">Navegação</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/catalog" className="hover:text-gold transition-colors">Coleções</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">Sobre Nós</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8">Apoio ao Cliente</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gold transition-colors">Guia de Medidas</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Formas de Pagamento</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Trocas e Devoluções</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Políticas de Privacidade</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-8">Escritório</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin size={18} className="text-gold mt-1 shrink-0" />
                <p className="text-sm text-gray-500">Av. Paulista, 1000 - São Paulo, SP</p>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={18} className="text-gold shrink-0" />
                <p className="text-sm text-gray-500">+55 11 99999-8888</p>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={18} className="text-gold shrink-0" />
                <p className="text-sm text-gray-500">contato@byhoney.com.br</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-medium">
          <p>© 2026 By Honey. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <span>Desenvolvido com sofisticação</span>
            <span className="text-gold">By Antigravity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
