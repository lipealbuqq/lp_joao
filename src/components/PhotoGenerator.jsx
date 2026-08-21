import React, { useRef, useState } from 'react';
import { Camera } from 'lucide-react';

export default function PhotoGenerator({ candidateInfo, onPhotoSelected }) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        if (onPhotoSelected) {
          onPhotoSelected(img);
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <section
      id="foto"
      style={{
        background: '#FFFFFF',
        padding: '72px 20px 80px',
        borderBottom: '1px solid #F1F5F9',
      }}
    >
      <div style={{
        maxWidth: '860px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
        />

        {/* Section Intro */}
        <p style={{
          fontSize: '13px',
          fontWeight: '800',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: candidateInfo.accentColor || '#E65100',
          margin: '0 0 10px 0',
        }}>
          Campanha 2026
        </p>

        <h2
          className="section-head-title"
          style={{
            fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(32px, 5.5vw, 50px)",
            color: "#162F87",
            letterSpacing: "0.03em",
            lineHeight: "1.15",
            margin: "0 0 14px 0",
          }}
        >
          CRIE SUA FOTO DE APOIO
        </h2>

        <p style={{
          fontSize: 'clamp(15px, 2vw, 18px)',
          color: '#64748B',
          maxWidth: '580px',
          margin: '0 auto 36px',
          lineHeight: '1.5',
        }}>
          Envie sua foto e gere artes oficiais de {candidateInfo.candidateName} para compartilhar nas redes sociais.
        </p>

        {/* Upload Action Box */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          style={{
            background: isDragOver ? "#FFEFE6" : "#FFF7F2",
          border: isDragOver ? "2px dashed #E65100" : "2px dashed #FFD6C2",
            borderRadius: '20px',
            padding: '48px 24px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'white',
            border: "1px solid #FFE0D1",
            color: "#E65100",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            
            boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
          }}>
            <Camera size={28} />
          </div>

          <div>
            <h3 style={{
              margin: '0 0 6px 0',
              fontSize: '18px',
              fontWeight: '800',
              color: '#0A2540',
            }}>
              Escolha sua foto
            </h3>
            <p style={{
              margin: 0,
              fontSize: '14px',
              color: '#64748B',
            }}>
              Arraste sua imagem para cá ou clique no botão abaixo
            </p>
          </div>

          <button
            type="button"
            style={{
              background: candidateInfo.accentColor || '#E65100',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              padding: '16px 48px',
              fontSize: '15px',
              fontWeight: '800',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(230, 81, 0, 0.3)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 26px rgba(230, 81, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(230, 81, 0, 0.3)';
            }}
          >
            ESCOLHER FOTO
          </button>
        </div>
      </div>
    </section>
  );
}
