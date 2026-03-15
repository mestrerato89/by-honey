import React from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-40 pb-32">
      <div className="container">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 italic">Fale Conosco</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Estamos aqui para tornar sua experiência By Honey inesquecível. Entre em contato por qualquer um de nossos canais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="bg-white rounded-3xl p-10 shadow-soft border border-gray-50">
            <h3 className="text-2xl font-serif mb-10">Canais de Atendimento</h3>
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">WhatsApp Atendimento</h4>
                  <p className="text-gray-500">+55 11 99999-8888</p>
                  <p className="text-[10px] text-gold font-bold mt-2 uppercase tracking-tighter">Responderemos em até 1 hora</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">E-mail</h4>
                  <p className="text-gray-500">contato@byhoney.com.br</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-cream flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Showroom</h4>
                  <p className="text-gray-500">Av. Paulista, 1000 - 12º Andar<br/>São Paulo, SP</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex flex-col">
            <h3 className="text-2xl font-serif mb-10 text-center md:text-left">Envie uma Mensagem</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Nome</label>
                  <input type="text" className="bg-white border border-gray-100 rounded-xl p-4 focus:border-gold outline-none transition-colors" placeholder="Seu nome" />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">E-mail</label>
                  <input type="email" className="bg-white border border-gray-100 rounded-xl p-4 focus:border-gold outline-none transition-colors" placeholder="seu@email.com" />
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Assunto</label>
                <select className="bg-white border border-gray-100 rounded-xl p-4 focus:border-gold outline-none transition-colors appearance-none">
                  <option>Dúvida sobre Produto</option>
                  <option>Trocas e Devoluções</option>
                  <option>Elogios e Sugestões</option>
                  <option>Parcerias</option>
                </select>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Mensagem</label>
                <textarea className="bg-white border border-gray-100 rounded-xl p-4 focus:border-gold outline-none transition-colors h-32" placeholder="Como podemos te ajudar?"></textarea>
              </div>
              <button className="w-full bg-gold text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brown-dark transition-all duration-300 shadow-gold">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
