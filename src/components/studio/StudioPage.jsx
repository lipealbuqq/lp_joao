import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import FormatPicker from './FormatPicker';
import StageCanvas from './StageCanvas';
import TemplateCard from './TemplateCard';

export default function StudioPage({
  userImage,
  onUserImageChange,
  templates = [],
  candidateInfo,
  onBackToHome
}) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0]?.id || null);
  const [photoState, setPhotoState] = useState({ x: 0, y: 0, zoom: 1, rotation: 0 });

  const currentTemplate = templates.find(t => t.id === selectedTemplateId) || templates[0];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          onUserImageChange(img);
          setPhotoState({ x: 0, y: 0, zoom: 1, rotation: 0 });
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* ══ STUDIO HEADER ═════════════════════════════════════════════ */}
      <header style={{
        background: candidateInfo.darkColor || '#162F87',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '12px 24px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}>
          {/* Back button */}
          <button
            type="button"
            onClick={onBackToHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              padding: '8px 18px',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'background 0.15s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; }}
          >
            <ArrowLeft size={16} />
            Voltar ao Início
          </button>

          {/* Logo center */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {candidateInfo.logoUrl ? (
              <img
                src={candidateInfo.logoUrl}
                alt={candidateInfo.candidateName}
                style={{ height: '36px', width: 'auto', objectFit: 'contain' }}
              />
            ) : (
              <span style={{ color: 'white', fontWeight: '900', fontSize: '16px' }}>
                {candidateInfo.candidateName.toUpperCase()} <span style={{ color: '#FFB700' }}>{candidateInfo.number}</span>
              </span>
            )}
          </div>

          {/* WhatsApp Zap button */}
          {candidateInfo.socials?.whatsapp && (
            <a
              href={candidateInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#25D366',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '50px',
                padding: '8px 16px',
                fontSize: '13px',
                fontWeight: '700',
              }}
            >
              <MessageCircle size={15} />
              <span className="hidden sm:inline">Zap da Campanha</span>
            </a>
          )}
        </div>
      </header>

      {/* ══ EDITORIAL INTRO BANNER ════════════════════════════════════ */}
      <section style={{
        background: candidateInfo.darkColor || '#162F87',
        color: 'white',
        padding: '40px 20px 48px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{
            fontSize: '12px',
            fontWeight: '800',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: candidateInfo.secondaryColor || '#FFB700',
            margin: '0 0 8px 0',
          }}>
            Campanha 2026
          </p>
          <h1 style={{
            fontSize: 'clamp(28px, 4.5vw, 42px)',
            fontWeight: '900',
            margin: '0 0 12px 0',
            letterSpacing: '-0.02em',
          }}>
            FAÇA SUA FOTO DE PERFIL.
          </h1>
          <p style={{
            fontSize: 'clamp(14px, 2vw, 17px)',
            color: '#CBD5E1',
            margin: 0,
            maxWidth: '560px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: '1.5',
          }}>
            Suba sua foto, escolha avatar, post ou story e baixe as três artes para espalhar o {candidateInfo.number || '70456'}.
          </p>
        </div>
      </section>

      {/* ══ STUDIO WORKSPACE (40% PALCO / 60% RESULTADOS) ══════════════ */}
      <main style={{
        flex: 1,
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        padding: '40px 24px 80px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'start',
        }}>
          {/* COLUNA ESQUERDA: PALCO / ENQUADRAMENTO */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}>
            <FormatPicker
              templates={templates}
              selectedId={selectedTemplateId}
              onSelect={(tpl) => setSelectedTemplateId(tpl.id)}
              accentColor={candidateInfo.accentColor || '#E65100'}
            />

            <StageCanvas
              userImage={userImage}
              template={currentTemplate}
              photoState={photoState}
              onPhotoStateChange={setPhotoState}
              candidateInfo={candidateInfo}
              onFileChange={handleFileChange}
            />
          </div>

          {/* COLUNA DIREITA: ARTES PRONTAS */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}>
            <div style={{
              borderBottom: '1px solid #E2E8F0',
              paddingBottom: '12px',
            }}>
              <h2 style={{
                margin: 0,
                fontSize: '18px',
                fontWeight: '900',
                color: '#0A2540',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}>
                Artes Prontas para Baixar
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
            }}>
              {templates.map((tpl) => (
                <TemplateCard
                  key={tpl.id}
                  template={tpl}
                  userImage={userImage}
                  photoState={photoState}
                  candidateInfo={candidateInfo}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* ══ FOOTER DO STUDIO ══════════════════════════════════════════ */}
      <footer style={{
        background: candidateInfo.darkColor || '#162F87',
        color: '#94A3B8',
        padding: '24px 20px',
        textAlign: 'center',
        fontSize: '13px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <p style={{ margin: '0 0 6px 0', color: 'white', fontWeight: '700' }}>
            Campanha Oficial — {candidateInfo.candidateName} {candidateInfo.number}
          </p>
          <p style={{ margin: 0, fontSize: '12px' }}>
            {candidateInfo.legalText || `${candidateInfo.roleTitle} • ${candidateInfo.city || 'Bahia'} • ${candidateInfo.party || 'União Brasil'}`}
          </p>
        </div>
      </footer>
    </div>
  );
}
