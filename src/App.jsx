import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PhotoGenerator from './components/PhotoGenerator';
import StudioPage from './components/studio/StudioPage';
import StickersSection from './components/StickersSection';
import JinglesSection from './components/JinglesSection';
import CampanhaSection from './components/CampanhaSection';
import Footer from './components/Footer';
import AdminModal from './components/admin/AdminModal';
import { Storage } from './utils/storage';

export default function App() {
  const [candidateInfo, setCandidateInfo] = useState(Storage.getCampaignInfo());
  const [analytics, setAnalytics] = useState(Storage.getAnalytics());
  const [templates, setTemplates] = useState(Storage.getTemplates());
  const [jingles, setJingles] = useState(Storage.getJingles());
  const [stickerPack, setStickerPack] = useState(Storage.getStickerPack?.());

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  // Navigation: 'home' | 'studio'
  const [currentView, setCurrentView] = useState('home');
  const [userPhoto, setUserPhoto] = useState(null);

  const checkRoute = () => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path === '/admin' || path.endsWith('/admin') || hash === '#admin') {
      setIsAdminOpen(true);
    } else if (hash === '#studio') {
      setCurrentView('studio');
    } else {
      setCurrentView('home');
    }
  };

  useEffect(() => {
    const updated = Storage.incrementAnalytic('pageViews');
    setAnalytics(updated);

    checkRoute();

    const handlePopState = (e) => {
      if (e.state?.view) {
        setCurrentView(e.state.view);
      } else {
        checkRoute();
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToStudio = (image) => {
    if (image) setUserPhoto(image);
    setCurrentView('studio');
    window.history.pushState({ view: 'studio' }, '', '#studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setCurrentView('home');
    window.history.pushState({ view: 'home' }, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.pathname === '/admin' || window.location.pathname.endsWith('/admin') || window.location.hash === '#admin') {
      window.history.pushState(null, '', '/');
    }
  };

  return (
    <div className="min-h-screen text-slate-900 flex flex-col font-sans" style={{ background: '#FFFFFF' }}>
      
      {currentView === 'studio' ? (
        /* ══ STUDIO PAGE (VIEW SEPARADA) ══ */
        <StudioPage
          userImage={userPhoto}
          onUserImageChange={setUserPhoto}
          templates={templates}
          candidateInfo={candidateInfo}
          onBackToHome={navigateToHome}
        />
      ) : (
        /* ══ LANDING PAGE PRINCIPAL ══ */
        <>
          {/* 1. Header com Logo Configurável e Navegação (sem cadeado) */}
          <Header
            candidateInfo={candidateInfo}
          />

          {/* 2. Hero: Capa Única (Key Visual Oficial) */}
          <Hero
            candidateInfo={candidateInfo}
          />

          {/* 3. Seção Foto de Apoio (Entrada Minimalista com Drag & Drop) */}
          <PhotoGenerator
            candidateInfo={candidateInfo}
            onPhotoSelected={(img) => navigateToStudio(img)}
          />

          {/* 4. Seção Figurinhas WhatsApp */}
          <StickersSection
            stickerPack={stickerPack}
            candidateInfo={candidateInfo}
          />

          {/* 5. Seção Jingles Oficiais */}
          <JinglesSection
            jingles={jingles}
            candidateInfo={candidateInfo}
          />

          {/* 6. Seção Informações da Campanha e Redes */}
          <CampanhaSection
            candidateInfo={candidateInfo}
          />

          {/* 7. Rodapé Institucional Sólido */}
          <Footer
            candidateInfo={candidateInfo}
          />
        </>
      )}

      {/* Painel Administrativo da Campanha (Acessível via /admin ou #admin) */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={handleCloseAdmin}
        candidateInfo={candidateInfo}
        onUpdateCandidateInfo={(data) => setCandidateInfo(data)}
        analytics={analytics}
        templates={templates}
        onUpdateTemplates={(data) => setTemplates(data)}
        jingles={jingles}
        onUpdateJingles={(data) => setJingles(data)}
      />

    </div>
  );
}
