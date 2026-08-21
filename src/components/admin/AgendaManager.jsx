import React, { useState } from 'react';
import { Plus, Trash2, Edit3, Calendar, MapPin, Clock, Check, X } from 'lucide-react';
import { Storage } from '../../utils/storage';

export default function AgendaManager({ events, onUpdateEvents }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [form, setForm] = useState({
    title: '',
    date: '',
    time: '09:00',
    dateBadge: '',
    location: '',
    city: 'Conceição do Jacuípe - BA',
    address: '',
    mapUrl: '',
    description: '',
    isHighlight: false,
    status: 'published'
  });

  const handleSave = (e) => {
    e.preventDefault();

    let updatedList = [];

    if (editingEvent) {
      updatedList = events.map(evt => evt.id === editingEvent.id ? { ...evt, ...form } : evt);
    } else {
      const newEvt = {
        id: `evt-${Date.now()}`,
        ...form,
        confirmedCount: 0
      };
      updatedList = [newEvt, ...events];
    }

    Storage.saveEvents(updatedList);
    onUpdateEvents(updatedList);

    // Reset Form
    setIsAdding(false);
    setEditingEvent(null);
    setForm({
      title: '',
      date: '',
      time: '09:00',
      dateBadge: '',
      location: '',
      city: 'Conceição do Jacuípe - BA',
      address: '',
      mapUrl: '',
      description: '',
      isHighlight: false,
      status: 'published'
    });
  };

  const handleEdit = (evt) => {
    setEditingEvent(evt);
    setForm({ ...evt });
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (confirm('Tem certeza que deseja excluir este evento da agenda?')) {
      const updatedList = events.filter(e => e.id !== id);
      Storage.saveEvents(updatedList);
      onUpdateEvents(updatedList);
    }
  };

  const handleToggleStatus = (id) => {
    const updatedList = events.map(e => e.id === id ? { ...e, status: e.status === 'published' ? 'draft' : 'published' } : e);
    Storage.saveEvents(updatedList);
    onUpdateEvents(updatedList);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-xl text-white">Gerenciador de Agenda</h3>
          <p className="text-xs text-slate-400">Adicione, edite e publique eventos da campanha.</p>
        </div>

        {!isAdding && (
          <button
            onClick={() => {
              setEditingEvent(null);
              setIsAdding(true);
            }}
            className="py-2.5 px-4 rounded-xl bg-campaign-gold-500 hover:bg-amber-400 text-slate-950 font-display font-black text-xs transition-all flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4 text-slate-950" />
            <span>NOVO EVENTO</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {isAdding && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-bold text-white text-base">
              {editingEvent ? 'Editar Evento' : 'Cadastrar Novo Evento'}
            </h4>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Título do Evento *</label>
              <input
                type="text"
                required
                placeholder="Ex: Grande Caminhada do 70456"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Badge de Data (ex: 22 AGO) *</label>
              <input
                type="text"
                required
                placeholder="Ex: 22 AGO"
                value={form.dateBadge}
                onChange={(e) => setForm({ ...form, dateBadge: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Horário *</label>
              <input
                type="text"
                required
                placeholder="Ex: 09:00"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Cidade / Região *</label>
              <input
                type="text"
                required
                placeholder="Ex: Conceição do Jacuípe - BA"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Ponto de Encontro / Local *</label>
              <input
                type="text"
                required
                placeholder="Ex: Centro — Concentração na Praça Matriz"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Endereço Completo</label>
              <input
                type="text"
                placeholder="Ex: Av. Getúlio Vargas, 120"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Link do Google Maps</label>
              <input
                type="url"
                placeholder="Ex: https://maps.google.com/..."
                value={form.mapUrl}
                onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Descrição do Evento</label>
              <textarea
                rows={2}
                placeholder="Detalhes para os apoiadores..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-campaign-gold-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-300">
              <input
                type="checkbox"
                checked={form.isHighlight}
                onChange={(e) => setForm({ ...form, isHighlight: e.target.checked })}
                className="rounded accent-campaign-gold-500 w-4 h-4"
              />
              <span>Marcar como Evento em Destaque</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="py-2.5 px-4 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="py-2.5 px-6 rounded-xl bg-campaign-gold-500 hover:bg-amber-400 text-slate-950 font-display font-black text-xs shadow-md"
            >
              SALVAR EVENTO
            </button>
          </div>
        </form>
      )}

      {/* Events List Table */}
      <div className="space-y-3">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-campaign-gold-400 font-bold text-[10px]">
                  {evt.dateBadge} • {evt.time}
                </span>
                {evt.isHighlight && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                    DESTAQUE
                  </span>
                )}
                <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${evt.status === 'published' ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'}`}>
                  {evt.status === 'published' ? 'PUBLICADO' : 'RASCUNHO'}
                </span>
              </div>

              <h4 className="font-bold text-white text-base mt-1">
                {evt.title}
              </h4>
              <p className="text-xs text-slate-400">
                {evt.location} ({evt.confirmedCount} presenças confirmadas)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleStatus(evt.id)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                {evt.status === 'published' ? 'Despublicar' : 'Publicar'}
              </button>

              <button
                onClick={() => handleEdit(evt)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400"
                title="Editar"
              >
                <Edit3 className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleDelete(evt.id)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-red-400"
                title="Excluir"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
