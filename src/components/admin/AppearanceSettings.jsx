import React, { useState, useRef } from 'react';
import { Save, Check, Upload, Image as ImageIcon } from 'lucide-react';
import { Storage } from '../../utils/storage';

export default function AppearanceSettings({ candidateInfo, onUpdateCandidateInfo }) {
  const [form, setForm] = useState({ ...candidateInfo });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const logoInputRef = useRef(null);
  const heroDesktopInputRef = useRef(null);
  const heroMobileInputRef = useRef(null);

  const handleFileUpload = (e, fieldKey) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setForm((prev) => ({ ...prev, [fieldKey]: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Storage.saveCampaignInfo(form);
    onUpdateCandidateInfo(form);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="font-bold text-xl text-white">Aparência da Campanha (Key Visual & Logo)</h3>
        <p className="text-xs text-slate-400">
          Substitua a identidade visual completa da plataforma com um único upload para novas campanhas.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>Aparência atualizada com sucesso! Todas as alterações estão ativas no site.</span>
        </div>
      )}

      {/* 1. Logo do Header */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase">
          1. Logo Oficial (Header & Rodapé)
        </label>
        <div className="flex items-center gap-4">
          <div className="w-40 h-16 rounded-xl bg-[#06142E] border border-white/10 flex items-center justify-center p-2 overflow-hidden">
            {form.logoUrl ? (
              <img src={form.logoUrl} alt="Logo Preview" className="max-h-full max-w-full object-contain" />
            ) : (
              <span className="text-xs text-slate-500">Sem Logo</span>
            )}
          </div>
          <input
            type="file"
            ref={logoInputRef}
            onChange={(e) => handleFileUpload(e, 'logoUrl')}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => logoInputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center gap-2"
          >
            <Upload className="w-3.5 h-3.5" />
            Substituir Logo
          </button>
        </div>
      </div>

      {/* 2. Capa Desktop (Hero Key Visual) */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase">
          2. Capa Principal Desktop (Key Visual Completo)
        </label>
        <p className="text-xs text-slate-400">
          Imagem única criada pelo designer (proporção recomendada: 1920x690 ou 16:9). O site não montará o Hero manualmente — a peça inteira será exibida como Key Visual oficial.
        </p>
        <div className="w-full h-36 rounded-xl bg-[#06142E] border border-white/10 flex items-center justify-center overflow-hidden relative">
          {form.heroDesktopUrl ? (
            <img src={form.heroDesktopUrl} alt="Capa Desktop" className="w-full h-full object-cover" />
          ) : (
            <span className="text-xs text-slate-500">Sem Imagem</span>
          )}
        </div>
        <input
          type="file"
          ref={heroDesktopInputRef}
          onChange={(e) => handleFileUpload(e, 'heroDesktopUrl')}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={() => heroDesktopInputRef.current?.click()}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center gap-2"
        >
          <Upload className="w-3.5 h-3.5" />
          Upload Nova Capa Desktop
        </button>
      </div>

      {/* 3. Capa Mobile (Opcional) */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase">
          3. Capa Mobile (Vertical / 1:1) — Opcional
        </label>
        <div className="flex items-center gap-4">
          <div className="w-24 h-24 rounded-xl bg-[#06142E] border border-white/10 flex items-center justify-center overflow-hidden">
            {form.heroMobileUrl ? (
              <img src={form.heroMobileUrl} alt="Capa Mobile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs text-slate-500 text-center px-1">Usa Desktop</span>
            )}
          </div>
          <input
            type="file"
            ref={heroMobileInputRef}
            onChange={(e) => handleFileUpload(e, 'heroMobileUrl')}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => heroMobileInputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center gap-2"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Capa Mobile
          </button>
        </div>
      </div>

      {/* 4. Cores Principais */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
        <label className="block text-xs font-bold text-slate-300 uppercase">
          4. Paleta de Cores da Campanha
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <span className="block text-xs text-slate-400 mb-1">Cor Primária (Azul)</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.primaryColor || '#0066CC'}
                onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={form.primaryColor || '#0066CC'}
                onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs text-slate-400 mb-1">Cor Destaque / CTA (Laranja)</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.accentColor || '#E65100'}
                onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={form.accentColor || '#E65100'}
                onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs text-slate-400 mb-1">Cor Secundária (Amarelo)</span>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.secondaryColor || '#FFB700'}
                onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={form.secondaryColor || '#FFB700'}
                onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
              />
            </div>
          </div>
        </div>
      </div>


      {/* 5. Integração com Feed do Instagram */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
        <label className="block text-xs font-bold text-slate-300 uppercase">
          5. Integração com Feed do Instagram (Auto-Atualização)
        </label>
        <p className="text-xs text-slate-400">
          Insira o Access Token da Meta / Instagram Graph API ou URL do feed para que o site atualize os 7 posts mais recentes automaticamente a cada nova publicação.
        </p>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Instagram Access Token (Ex: IGAAR...)"
            value={form.instagramToken || ""}
            onChange={(e) => setForm({ ...form, instagramToken: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
          />
          <input
            type="text"
            placeholder="Ou Endpoint de Feed Personalizado (Ex: https://api.behold.so/...)"
            value={form.instagramFeedApi || ""}
            onChange={(e) => setForm({ ...form, instagramFeedApi: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
          />
        </div>
      </div>

      {/* Salvar */}
      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-[#E65100] hover:bg-[#D84300] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
      >
        <Save className="w-4 h-4" />
        <span>SALVAR APARÊNCIA DA CAMPANHA</span>
      </button>
    </form>
  );
}
