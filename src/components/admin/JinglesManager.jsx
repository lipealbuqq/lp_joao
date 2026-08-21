import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Storage } from '../../utils/storage';

export default function JinglesManager({ jingles, onUpdateJingles }) {
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({
    title: '',
    type: 'Oficial',
    duration: '02:00',
    description: ''
  });

  const handleSave = (e) => {
    e.preventDefault();
    const newJingle = {
      id: `jingle-${Date.now()}`,
      title: form.title,
      type: form.type || 'Oficial',
      duration: form.duration || '02:00',
      description: form.description || '',
      audioToneFrequency: 440 + Math.floor(Math.random() * 200),
      bpm: 130
    };

    const updated = [...jingles, newJingle];
    Storage.saveJingles(updated);
    onUpdateJingles(updated);

    setIsAdding(false);
    setForm({ title: '', type: 'Oficial', duration: '02:00', description: '' });
  };

  const handleDelete = (id) => {
    const updated = jingles.filter(j => j.id !== id);
    Storage.saveJingles(updated);
    onUpdateJingles(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-xl text-white">Gerenciador de Jingles</h3>
          <p className="text-xs text-slate-400">Adicione novas faixas e versões de áudios da campanha.</p>
        </div>

        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="py-2.5 px-4 rounded-xl bg-[#FFB700] hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4 text-slate-950" />
            <span>NOVA FAIXA</span>
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-bold text-white text-base">Cadastrar Nova Música / Jingle</h4>
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Título da Música *</label>
              <input
                type="text"
                required
                placeholder="Ex: Jingle Paredão 2026"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Tipo / Categoria</label>
              <input
                type="text"
                placeholder="Ex: Piseiro, Paredão, WhatsApp"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Duração (mm:ss)</label>
              <input
                type="text"
                placeholder="Ex: 01:45"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <button type="button" onClick={() => setIsAdding(false)} className="py-2 px-4 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold">
              Cancelar
            </button>
            <button type="submit" className="py-2 px-6 rounded-xl bg-[#FFB700] hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md">
              SALVAR JINGLE
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {jingles.map((j) => (
          <div key={j.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#FFB700]">
                {j.type || 'Oficial'} • {j.duration || '02:00'}
              </div>
              <h4 className="font-bold text-white text-base mt-0.5">{j.title}</h4>
            </div>

            <button
              type="button"
              onClick={() => handleDelete(j.id)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
              title="Excluir Jingle"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
