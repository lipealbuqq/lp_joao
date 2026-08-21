import React from 'react';

export default function Navbar() {
  return (
    <div style={{ paddingTop: '20px', paddingBottom: '0', position: 'relative', zIndex: 30 }}>
      {/* Navbar pill aligned to left edge of the hero content area */}
      <nav style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '32px',
        padding: '12px 32px',
        borderRadius: '50px',
        background: candidateInfo.darkColor || '#162F87',
        marginLeft: '40px',
        fontSize: '14px',
        fontWeight: '600',
        color: 'white',
        letterSpacing: '0.01em',
      }}>
        <a href="#foto" style={{ color: 'white', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = '#FFC107'}
          onMouseLeave={e => e.target.style.color = 'white'}>
          Foto de Apoio
        </a>
        <a href="#jingle" style={{ color: 'white', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = '#FFC107'}
          onMouseLeave={e => e.target.style.color = 'white'}>
          Jingle
        </a>
        <a href="#figurinhas" style={{ color: 'white', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = '#FFC107'}
          onMouseLeave={e => e.target.style.color = 'white'}>
          Fingurinhas
        </a>
        <a href="#campanha" style={{ color: 'white', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.color = '#FFC107'}
          onMouseLeave={e => e.target.style.color = 'white'}>
          Campanha
        </a>
      </nav>
    </div>
  );
}
