import React, { useState } from 'react';
import { Download, FileText, Image, FolderArchive, Smartphone, Eye, Sparkles, X } from 'lucide-react';
import { Storage } from '../utils/storage';

export default function MaterialsSection({ materials = [], candidateInfo }) {
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const handleDownload = (mat) => {
    Storage.incrementAnalytic('sharesCount');
    
    // Simulate high-res file download
    const content = `Material Oficial da Campanha - João de Furão #${candidateInfo.number} - ${mat.title}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `material-${mat.id}-${candidateInfo.number}.txt`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="materiais" className="py-16 lg:py-24 relative bg-campaign-navy-900/80 border-t border-b border-slate-800/80">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Download className="w-4 h-4" />
            <span>CENTRAL DE MATERIAIS DE APOIO</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight mb-4">
            Materiais de <span className="gradient-text-gold">Campanha para Download</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-medium">
            Artes para redes sociais, papéis de parede, panfletos de propostas em PDF e marcas oficiais da campanha.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {materials.map((mat) => (
            <div
              key={mat.id}
              className="glass-panel p-5 rounded-3xl border border-slate-800 hover:border-campaign-gold-500/60 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Preview Thumbnail Box */}
                <div className={`w-full aspect-[4/3] rounded-2xl bg-gradient-to-tr ${mat.previewBg || 'from-blue-900 to-indigo-950'} p-4 flex flex-col items-center justify-center text-center shadow-lg border border-white/10 mb-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                  
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-950/80 text-campaign-gold-400 mb-2">
                    {mat.badgeText || 'OFICIAL'}
                  </span>

                  <span className="font-display font-black text-white text-base leading-snug">
                    {mat.title}
                  </span>
                </div>

                <div className="text-xs font-bold text-campaign-gold-500 uppercase tracking-widest mb-1">
                  {mat.category} • {mat.type}
                </div>

                <h3 className="font-display font-bold text-base text-white mb-2 leading-snug">
                  {mat.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {mat.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                <button
                  onClick={() => setSelectedMaterial(mat)}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Visualizar Detalhes"
                >
                  <Eye className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDownload(mat)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-campaign-gold-500 hover:bg-amber-400 text-slate-950 font-display font-black text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>BAIXAR ({mat.fileSize})</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Preview Modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl max-w-lg w-full border border-slate-700 relative">
            <button
              onClick={() => setSelectedMaterial(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-xs font-bold text-campaign-gold-400 uppercase tracking-widest mb-1">
              PREVIEW DO MATERIAL
            </div>
            <h3 className="font-display font-black text-2xl text-white mb-3">
              {selectedMaterial.title}
            </h3>

            <div className={`w-full aspect-video rounded-2xl bg-gradient-to-tr ${selectedMaterial.previewBg} p-6 flex flex-col items-center justify-center text-center shadow-inner border border-white/20 mb-4`}>
              <span className="font-display font-black text-2xl text-white drop-shadow-md">
                JOÃO DE FURÃO #{candidateInfo.number}
              </span>
              <span className="text-xs font-semibold text-amber-300 mt-2">
                {selectedMaterial.badgeText}
              </span>
            </div>

            <p className="text-sm text-slate-300 mb-6">
              {selectedMaterial.description} (Formato: {selectedMaterial.type}, Tamanho: {selectedMaterial.fileSize})
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  handleDownload(selectedMaterial);
                  setSelectedMaterial(null);
                }}
                className="w-full py-3.5 rounded-xl bg-campaign-gold-500 hover:bg-amber-400 text-slate-950 font-display font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-slate-950" />
                <span>CONFIRMAR DOWNLOAD</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
