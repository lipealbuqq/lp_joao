import React from 'react';
import { Download } from 'lucide-react';
import { Storage } from '../utils/storage';

export default function StickersSection({ stickerPack, candidateInfo }) {
  const handleDownloadPack = () => {
    Storage.incrementAnalytic('stickerDownloads');
    const link = document.createElement('a');
    link.download = `pack-figurinhas-${candidateInfo.candidateName.toLowerCase().replace(/\s+/g, '-')}-${candidateInfo.number || '70456'}.png`;
    link.href = stickerPack?.imageUrl || '/assets/PACK.png';
    link.click();
  };

  return (
    <section
      id="figurinhas"
      style={{
        background: '#F8FAFC',
        padding: '80px 20px',
        borderBottom: '1px solid #F1F5F9',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center',
        }}>
          {/* LEFT: Editorial Text & Action */}
          <div>
            <p style={{
              fontSize: '13px',
              fontWeight: '800',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: candidateInfo.accentColor || '#E65100',
              margin: '0 0 10px 0',
            }}>
              WhatsApp
            </p>

            <h2
              className="section-head-title"
              style={{
                fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(32px, 5.5vw, 50px)",
                color: "#162F87",
                letterSpacing: "0.03em",
                lineHeight: "1.1",
                margin: "0 0 16px 0",
              }}
            >
              FIGURINHAS
            </h2>

            <p style={{
              fontSize: '18px',
              fontWeight: '700',
              color: '#1E293B',
              margin: '0 0 12px 0',
            }}>
              Leve a campanha para o WhatsApp.
            </p>

            <p style={{
              fontSize: '15px',
              color: '#64748B',
              lineHeight: '1.6',
              margin: '0 0 32px 0',
              maxWidth: '440px',
            }}>
              {stickerPack?.description || 'Baixe o pacote completo com todas as figurinhas oficiais para espalhar nos grupos e redes sociais.'}
            </p>

            <button
              type="button"
              onClick={handleDownloadPack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: candidateInfo.accentColor || '#E65100',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                padding: '16px 40px',
                fontSize: '15px',
                fontWeight: '800',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(230, 81, 0, 0.25)',
                transition: 'opacity 0.15s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              <Download size={18} />
              BAIXAR PACK
            </button>
          </div>

          {/* RIGHT: Pack Preview Image */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
          }}>
            <img
              src={stickerPack?.imageUrl || '/assets/PACK.png'}
              alt="Pack de Figurinhas Oficial"
              style={{
                width: '100%',
                maxWidth: '460px',
                height: 'auto',
                display: 'block',
                borderRadius: '16px',
              }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
