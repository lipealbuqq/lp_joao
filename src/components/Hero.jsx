import React from 'react';

/**
 * HERO — Capa Única / Key Visual da Campanha
 *
 * Arquitetura Reutilizável:
 * - Renderiza diretamente a peça gráfica oficial criada pelo designer.
 * - Suporta imagem Desktop e Mobile configuráveis no painel.
 * - Sem fragmentos HTML/CSS artificiais sobrepostos.
 */
export default function Hero({ candidateInfo }) {
  const desktopImg = candidateInfo.heroDesktopUrl || '/hero_desktop.png';
  const mobileImg = candidateInfo.heroMobileUrl || candidateInfo.heroDesktopUrl || '/hero_mobile.png';

  return (
    <section
      id="hero-capa"
      style={{
        width: '100%',
        background: candidateInfo.darkColor || '#162F87',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        width: '100%',
        maxWidth: '1920px',
        margin: '0 auto',
        display: 'block',
      }}>
        <picture>
          {mobileImg && (
            <source
              media="(max-width: 768px)"
              srcSet={mobileImg}
            />
          )}
          <img
            src={desktopImg}
            alt={`Capa Oficial de Campanha — ${candidateInfo.candidateName} ${candidateInfo.number}`}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              maxHeight: '740px',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </div>
    </section>
  );
}
