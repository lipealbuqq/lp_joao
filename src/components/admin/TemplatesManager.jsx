import React, { useState } from 'react';
import { Plus, Trash2, ShieldAlert, X } from 'lucide-react';
import { Storage } from '../../utils/storage';

export default function TemplatesManager({ templates, onUpdateTemplates }) {
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'Feed / WhatsApp',
    aspectRatio: '1:1',
    width: 1080,
    height: 1080,
    cropShape: 'rectangle',
    badgeText: 'EU TÔ COM JOÃO #70456',
    subText: 'Juntos pelo Futuro!'
  });

  const handleSave = (e) => {
    e.preventDefault();
    const newTpl = {
      id: `template-${Date.now()}`,
      name: form.name,
      category: form.category,
      aspectRatio: form.aspectRatio,
      width: parseInt(form.width),
      height: parseInt(form.height),
      cropArea: {
        x: 90,
        y: 90,
        width: parseInt(form.width) - 180,
        height: parseInt(form.height) - 240,
        shape: form.cropShape
      },
      badgeText: form.badgeText,
      subText: form.subText,
      isDefault: false
    };

    const updated = [...templates, newTpl];
    Storage.saveTemplates(updated);
    onUpdateTemplates(updated);

    setIsAdding(false);
    setForm({
      name: '',
      category: 'Feed / WhatsApp',
      aspectRatio: '1:1',
      width: 1080,
      height: 1080,
      cropShape: 'rectangle',
      badgeText: 'EU TÔ COM JOÃO #70456',
      subText: 'Juntos pelo Futuro!'
    });
  };

  const handleDelete = (id) => {
    if (templates.length <= 1) return;
    const updated = templates.filter(t => t.id !== id);
    Storage.saveTemplates(updated);
    onUpdateTemplates(updated);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-xl text-white">Gerenciador de Molduras (Templates)</h3>
          <p className="text-xs text-slate-400">Cadastre novas molduras e formatos para o Gerador de Fotos de Apoio.</p>
        </div>

        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="py-2.5 px-4 rounded-xl bg-[#FFB700] hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4 text-slate-950" />
            <span>NOVA MOLDURA</span>
          </button>
        )}
      </div>

      {/* Info Privacy Callout */}
      <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0 text-blue-400" />
        <span>O sistema armazena apenas as configurações da moldura oficial. Nenhuma foto de apoiador é enviada ou mantida em servidor.</span>
      </div>

      {/* Add Form */}
      {isAdding && (
        <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-bold text-white text-base">Cadastrar Nova Moldura</h4>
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
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Nome da Moldura *</label>
              <input
                type="text"
                required
                placeholder="Ex: Card Quadrado Oficial"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Categoria</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              >
                <option value="Perfil">Perfil</option>
                <option value="Feed / WhatsApp">Feed / WhatsApp (1:1)</option>
                <option value="Stories">Stories & Reels (9:16)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Formato do Recorte</label>
              <select
                value={form.cropShape}
                onChange={(e) => setForm({ ...form, cropShape: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              >
                <option value="rectangle">Retangular (Quadrado)</option>
                <option value="circle">Circular (Avatar)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Texto da Faixa Principal</label>
              <input
                type="text"
                required
                placeholder="Ex: EU TÔ COM JOÃO #70456"
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="py-2 px-4 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="py-2 px-6 rounded-xl bg-[#FFB700] hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md"
            >
              SALVAR MOLDURA
            </button>
          </div>
        </form>
      )}

      {/* Templates List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-[#FFB700]">
                {tpl.category} • {tpl.aspectRatio}
              </span>
              <h4 className="font-bold text-white text-base mt-1">
                {tpl.name}
              </h4>
              <p className="text-xs text-slate-400">
                {tpl.width}x{tpl.height}px • Recorte: {tpl.cropArea?.shape || 'retangular'}
              </p>
            </div>

            {templates.length > 1 && (
              <button
                type="button"
                onClick={() => handleDelete(tpl.id)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
                title="Excluir Template"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
