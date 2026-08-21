import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Navigation, CheckCircle2, Share2, Sparkles, UserCheck } from 'lucide-react';
import { Storage } from '../utils/storage';

export default function AgendaSection({ events = [], candidateInfo }) {
  const [confirmedEvents, setConfirmedEvents] = useState({});
  const [filterTab, setFilterTab] = useState('all'); // 'all', 'upcoming'

  const publishedEvents = events.filter(e => e.status !== 'draft');

  const handleConfirmAttendance = (evt) => {
    setConfirmedEvents(prev => {
      const current = prev[evt.id] || false;
      const updated = { ...prev, [evt.id]: !current };
      
      // Update local storage event counter
      const updatedEventsList = events.map(item => {
        if (item.id === evt.id) {
          return {
            ...item,
            confirmedCount: item.confirmedCount + (!current ? 1 : -1)
          };
        }
        return item;
      });
      Storage.saveEvents(updatedEventsList);

      return updated;
    });
  };

  const handleShareEvent = (evt) => {
    const text = encodeURIComponent(
      `🗓️ *AGENDA DE JOÃO DE FURÃO #${candidateInfo.number}*\n\n` +
      `📌 *${evt.title}*\n` +
      `📅 Data: ${evt.dateBadge} às ${evt.time}\n` +
      `📍 Local: ${evt.location}\n` +
      `🏢 Endereço: ${evt.address}\n\n` +
      `Vem com a gente! Confira todos os detalhes na Central Digital: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="agenda" className="py-16 lg:py-24 relative bg-campaign-navy-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-4 h-4" />
            <span>AGENDA OFICIAL DA CAMPANHA</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4">
            Próximos <span className="gradient-text-gold">Eventos e Caminhadas</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-medium">
            Confira a programação completa de comícios, arrastões e visitas comunitárias. Participe e traga sua família!
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {publishedEvents.map((evt) => {
            const isConfirmed = confirmedEvents[evt.id] || false;
            return (
              <div
                key={evt.id}
                className={`glass-panel p-6 rounded-3xl border transition-all flex flex-col justify-between relative overflow-hidden ${
                  evt.isHighlight
                    ? 'border-campaign-gold-500/80 bg-gradient-to-br from-campaign-navy-800 to-slate-950 shadow-glow-gold'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-900/60'
                }`}
              >
                {/* Destaque Ribbon */}
                {evt.isHighlight && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-campaign-orange-600 to-campaign-orange-500 text-white font-display font-black text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    ★ PRÓXIMO DESTAQUE
                  </div>
                )}

                <div>
                  {/* Date & Time Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="px-4 py-3 rounded-2xl bg-gradient-to-tr from-campaign-navy-900 to-slate-950 border border-campaign-gold-500/40 text-center shrink-0">
                      <div className="font-display font-black text-xl text-campaign-gold-400 leading-none">
                        {evt.dateBadge.split(' ')[0]}
                      </div>
                      <div className="text-[11px] font-bold text-slate-300 uppercase tracking-widest mt-0.5">
                        {evt.dateBadge.split(' ')[1] || 'AGO'}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-campaign-gold-400 uppercase tracking-wider mb-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{evt.time} hrs • {evt.city}</span>
                      </div>
                      <h3 className="font-display font-black text-xl text-white leading-tight">
                        {evt.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                    {evt.description}
                  </p>

                  {/* Location & Address */}
                  <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-1 mb-6">
                    <div className="flex items-center gap-2 font-bold text-white">
                      <MapPin className="w-4 h-4 text-campaign-gold-500 shrink-0" />
                      <span>{evt.location}</span>
                    </div>
                    <div className="text-slate-400 pl-6">
                      {evt.address}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  
                  {/* Attendance Confirm Button */}
                  <button
                    onClick={() => handleConfirmAttendance(evt)}
                    className={`py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
                      isConfirmed
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-emerald-400" />
                    <span>{isConfirmed ? 'PRESENÇA CONFIRMADA!' : 'EU VOU!'}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/60 text-[10px] text-amber-300">
                      ({evt.confirmedCount + (isConfirmed ? 1 : 0)})
                    </span>
                  </button>

                  {/* Links (Maps & Share) */}
                  <div className="flex items-center gap-2">
                    <a
                      href={evt.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-blue-900/40 hover:bg-blue-800/60 text-blue-300 font-semibold text-xs border border-blue-500/30 transition-colors flex items-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>VER NO MAPA</span>
                    </a>

                    <button
                      onClick={() => handleShareEvent(evt)}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 transition-colors"
                      title="Compartilhar Evento"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
