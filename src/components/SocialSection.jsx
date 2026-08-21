import React from 'react';
import { MessageCircle, ArrowUpRight, ShieldCheck, Users } from 'lucide-react';
import { Storage } from '../utils/storage';

export default function SocialSection({ candidateInfo }) {
  const handleWhatsAppGroupClick = () => {
    Storage.incrementAnalytic('whatsappClicks');
    window.open(candidateInfo.whatsappGroupUrl || candidateInfo.socials.whatsapp, '_blank');
  };

  return (
    <section className="py-16 lg:py-24 relative bg-campaign-navy-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* VIP WhatsApp Community Banner */}
        <div className="glass-card-gold p-8 sm:p-12 rounded-3xl border border-campaign-gold-500/50 mb-16 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
                <Users className="w-4 h-4" />
                <span>GRUPO VIP DE APOIADORES NO WHATSAPP</span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-3">
                Entre na Nossa Comunidade Oficial do WhatsApp
              </h2>

              <p className="text-slate-200 text-base sm:text-lg max-w-2xl font-medium leading-relaxed">
                Receba novidades da campanha em primeira mão, agenda de caminhadas, áudios exclusivos e materiais para compartilhar com seus amigos!
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <button
                onClick={handleWhatsAppGroupClick}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-black text-lg shadow-glow-gold hover:scale-105 transition-all flex items-center justify-center gap-3 group"
              >
                <MessageCircle className="w-6 h-6 text-slate-950 fill-current" />
                <span>ENTRAR NO GRUPO VIP</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

          </div>
        </div>

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight mb-2">
            Acompanhe <span className="gradient-text-gold">João de Furão</span> nas Redes Sociais
          </h3>
          <p className="text-slate-300 text-sm font-medium">
            Siga nossos perfis oficiais e fique conectado diariamente com a campanha.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          
          <a
            href={candidateInfo.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-pink-500/50 hover:bg-pink-950/20 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 flex items-center justify-center text-white mb-3 shadow-md group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-white text-base mb-0.5">Instagram</span>
            <span className="text-xs text-slate-400">@joaodefuraooficial</span>
          </a>

          <a
            href={candidateInfo.socials.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-700 flex items-center justify-center text-cyan-400 mb-3 shadow-md group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 fill-current text-cyan-400" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.29 0 .56.04.82.12V9.4a6.27 6.27 0 00-1-.08 6.34 6.34 0 106.34 6.34V9a8.16 8.16 0 004.95 1.66V7.21a4.85 4.85 0 01-1-.52z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-white text-base mb-0.5">TikTok</span>
            <span className="text-xs text-slate-400">@joaodefurao</span>
          </a>

          <a
            href={candidateInfo.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:bg-blue-950/20 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-3 shadow-md group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-white text-base mb-0.5">Facebook</span>
            <span className="text-xs text-slate-400">/joaodefuraooficial</span>
          </a>

          <a
            href={candidateInfo.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-red-500/50 hover:bg-red-950/20 transition-all flex flex-col items-center text-center group"
          >
            <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white mb-3 shadow-md group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-white text-base mb-0.5">YouTube</span>
            <span className="text-xs text-slate-400">Canal Oficial</span>
          </a>

        </div>

      </div>

    </section>
  );
}
