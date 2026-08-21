import React from 'react';
import { Camera, Smile, Music, Calendar, Download } from 'lucide-react';

export default function MobileBottomNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 py-2 px-3 flex items-center justify-around shadow-2xl">
      <a
        href="#foto"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-campaign-gold-400 active:text-campaign-gold-400 transition-colors"
      >
        <Camera className="w-5 h-5 text-campaign-gold-500" />
        <span>Foto</span>
      </a>

      <a
        href="#figurinhas"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-emerald-400 active:text-emerald-400 transition-colors"
      >
        <Smile className="w-5 h-5 text-emerald-400" />
        <span>Stickers</span>
      </a>

      <a
        href="#jingles"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-campaign-orange-400 active:text-campaign-orange-400 transition-colors"
      >
        <Music className="w-5 h-5 text-campaign-orange-500" />
        <span>Jingles</span>
      </a>

      <a
        href="#agenda"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-blue-400 active:text-blue-400 transition-colors"
      >
        <Calendar className="w-5 h-5 text-blue-400" />
        <span>Agenda</span>
      </a>

      <a
        href="#materiais"
        className="flex flex-col items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-purple-400 active:text-purple-400 transition-colors"
      >
        <Download className="w-5 h-5 text-purple-400" />
        <span>Kit</span>
      </a>
    </div>
  );
}
