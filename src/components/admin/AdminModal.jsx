import React, { useState } from 'react';
import { Lock, X, Camera, Music, Palette, Settings, ShieldCheck, Key } from 'lucide-react';
import AppearanceSettings from './AppearanceSettings';
import TemplatesManager from './TemplatesManager';
import JinglesManager from './JinglesManager';
import CampaignSettings from './CampaignSettings';
import { Storage } from '../../utils/storage';

export default function AdminModal({
  isOpen,
  onClose,
  candidateInfo,
  onUpdateCandidateInfo,
  analytics,
  templates,
  onUpdateTemplates,
  jingles,
  onUpdateJingles
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(Storage.isAdminAuthenticated());
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState(false);
  const [activeTab, setActiveTab] = useState('appearance'); // appearance, templates, jingles, settings

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim() === '44' || passcode.trim() === '70456' || passcode.trim().toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      Storage.setAdminAuthenticated(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    Storage.setAdminAuthenticated(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2540]/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-[#0A2540] text-white w-full max-w-3xl rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-[#06142E] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFB700]/20 border border-[#FFB700]/40 flex items-center justify-center text-[#FFB700]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">
                Painel Administrativo da Campanha
              </h2>
              <p className="text-xs text-slate-400">
                {candidateInfo.candidateName} #{candidateInfo.number || '70456'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Login Screen */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center max-w-md mx-auto my-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#0066CC]/20 border border-[#0066CC]/40 flex items-center justify-center text-[#FFB700] mb-4">
              <Key className="w-7 h-7" />
            </div>

            <h3 className="font-bold text-xl text-white mb-1">
              Acesso da Equipe
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Digite a senha de administrador (Senha: <strong>70456</strong> ou <strong>admin</strong>)
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Digite a senha"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#06142E] border border-white/20 text-white placeholder-slate-500 text-center text-lg font-mono focus:outline-none focus:border-[#FFB700]"
                />
                {passError && (
                  <p className="text-xs text-red-400 mt-1 font-bold">
                    Senha incorreta! Use: 70456 ou admin
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#E65100] hover:bg-[#D84300] text-white font-bold text-sm shadow-md transition-all"
              >
                Entrar no Painel
              </button>
            </form>
          </div>
        ) : (
          /* Admin Tabs */
          <div className="flex-1 flex flex-col min-h-0">
            
            <div className="bg-[#06142E] px-6 pt-3 border-b border-white/10 flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                onClick={() => setActiveTab('appearance')}
                className={`py-2.5 px-4 rounded-t-xl text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                  activeTab === 'appearance'
                    ? 'bg-[#0A2540] border-white/20 text-[#FFB700]'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Palette className="w-4 h-4" />
                <span>Aparência (Logo & Capa)</span>
              </button>

              <button
                onClick={() => setActiveTab('templates')}
                className={`py-2.5 px-4 rounded-t-xl text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                  activeTab === 'templates'
                    ? 'bg-[#0A2540] border-white/20 text-[#FFB700]'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Foto de Apoio (Molduras)</span>
              </button>

              <button
                onClick={() => setActiveTab('jingles')}
                className={`py-2.5 px-4 rounded-t-xl text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                  activeTab === 'jingles'
                    ? 'bg-[#0A2540] border-white/20 text-[#FFB700]'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Music className="w-4 h-4" />
                <span>Jingles</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`py-2.5 px-4 rounded-t-xl text-xs font-bold transition-all flex items-center gap-2 border-t border-x ${
                  activeTab === 'settings'
                    ? 'bg-[#0A2540] border-white/20 text-[#FFB700]'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Informações & Redes</span>
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 bg-[#0A2540]">
              {activeTab === 'appearance' && (
                <AppearanceSettings candidateInfo={candidateInfo} onUpdateCandidateInfo={onUpdateCandidateInfo} />
              )}

              {activeTab === 'templates' && (
                <TemplatesManager templates={templates} onUpdateTemplates={onUpdateTemplates} />
              )}

              {activeTab === 'jingles' && (
                <JinglesManager jingles={jingles} onUpdateJingles={onUpdateJingles} />
              )}

              {activeTab === 'settings' && (
                <CampaignSettings candidateInfo={candidateInfo} onUpdateCandidateInfo={onUpdateCandidateInfo} />
              )}
            </div>

            <div className="p-4 border-t border-white/10 bg-[#06142E] flex items-center justify-between shrink-0">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Painel Multi-Campanha • Atualização Instantânea</span>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                Sair
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
