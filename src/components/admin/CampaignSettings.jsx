import React, { useState } from 'react';
import { Save, Check } from 'lucide-react';
import { Storage } from '../../utils/storage';

export default function CampaignSettings({ candidateInfo, onUpdateCandidateInfo }) {
  const [form, setForm] = useState({
    ...candidateInfo,
    socials: { ...candidateInfo.socials }
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    Storage.saveCampaignInfo(form);
    onUpdateCandidateInfo(form);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h3 className="font-bold text-xl text-white">Informações da Campanha & Redes</h3>
        <p className="text-xs text-slate-400">Atualize os dados eleitorais, slogan, redes sociais e texto legal de rodapé.</p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Configurações salvas com sucesso! A landing page foi atualizada.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Nome do Candidato *</label>
          <input
            type="text"
            required
            value={form.candidateName}
            onChange={(e) => setForm({ ...form, candidateName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Número da Campanha *</label>
          <input
            type="text"
            required
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Cargo Disputado</label>
          <input
            type="text"
            value={form.roleTitle || ''}
            onChange={(e) => setForm({ ...form, roleTitle: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Cidade / Estado</label>
          <input
            type="text"
            value={form.city || ''}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Slogan Oficial</label>
          <input
            type="text"
            value={form.slogan || ''}
            onChange={(e) => setForm({ ...form, slogan: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Link do WhatsApp da Campanha</label>
          <input
            type="url"
            value={form.socials?.whatsapp || ''}
            onChange={(e) => setForm({
              ...form,
              socials: { ...form.socials, whatsapp: e.target.value }
            })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Instagram Oficial</label>
          <input
            type="url"
            value={form.socials?.instagram || ''}
            onChange={(e) => setForm({
              ...form,
              socials: { ...form.socials, instagram: e.target.value }
            })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">TikTok Oficial</label>
          <input
            type="url"
            value={form.socials?.tiktok || ''}
            onChange={(e) => setForm({
              ...form,
              socials: { ...form.socials, tiktok: e.target.value }
            })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Texto Legal do Rodapé (CNPJ / Eleição)</label>
          <input
            type="text"
            value={form.legalText || ''}
            onChange={(e) => setForm({ ...form, legalText: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-[#FFB700]"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#E65100] hover:bg-[#D84300] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>SALVAR INFORMAÇÕES DA CAMPANHA</span>
        </button>
      </div>
    </form>
  );
}
