import React from 'react';
import { Eye, Camera, Smile, Music, Share2, MessageCircle, Award, TrendingUp } from 'lucide-react';

export default function DashboardAnalytics({ analytics }) {
  return (
    <div className="space-y-6">
      
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Visitas Totais</span>
            <Eye className="w-4 h-4 text-blue-400" />
          </div>
          <div className="font-display font-black text-2xl text-white">
            {(analytics.pageViews || 0).toLocaleString('pt-BR')}
          </div>
          <div className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+12.4% esta semana</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Fotos Geradas</span>
            <Camera className="w-4 h-4 text-campaign-gold-400" />
          </div>
          <div className="font-display font-black text-2xl text-campaign-gold-400">
            {(analytics.photosCreated || 0).toLocaleString('pt-BR')}
          </div>
          <div className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18.5% engajamento</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Stickers Baixados</span>
            <Smile className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display font-black text-2xl text-emerald-400">
            {(analytics.stickerDownloads || 0).toLocaleString('pt-BR')}
          </div>
          <div className="text-[11px] text-slate-400 font-semibold mt-1">
            Downloads de pacotes
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Jingles Tocados</span>
            <Music className="w-4 h-4 text-campaign-orange-500" />
          </div>
          <div className="font-display font-black text-2xl text-campaign-orange-400">
            {(analytics.jinglePlays || 0).toLocaleString('pt-BR')}
          </div>
          <div className="text-[11px] text-slate-400 font-semibold mt-1">
            {(analytics.jingleDownloads || 0)} downloads MP3
          </div>
        </div>

      </div>

      {/* Top Performing Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-campaign-gold-500/20 text-campaign-gold-400 shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Template Mais Utilizado no Gerador
            </div>
            <div className="font-display font-bold text-lg text-white">
              {analytics.topTemplate || 'Eu Tô Com João (Card 1:1)'}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Responsável por 64% das fotos geradas pelos apoiadores.
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-campaign-orange-500/20 text-campaign-orange-400 shrink-0">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Jingle Mais Baixado
            </div>
            <div className="font-display font-bold text-lg text-white">
              {analytics.topJingle || 'Jingle Oficial — O Trabalho Continua (Paredão Remix)'}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Maior volume de compartilhamento via WhatsApp.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
