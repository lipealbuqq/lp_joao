import React from 'react';
import { MessageCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon, TikTokIcon } from './SocialIcons';

export default function Footer({ candidateInfo }) {
  return (
    <footer
      style={{
        background: candidateInfo.darkColor || '#162F87',
        color: '#94A3B8',
        paddingTop: '64px',
        paddingBottom: '48px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
      }}>
        {/* Main Footer Row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '28px',
        }}>
          {/* LEFT: Configurable Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {candidateInfo.logoUrl ? (
              <img
                src={candidateInfo.logoUrl}
                alt={candidateInfo.candidateName}
                style={{
                  height: '44px',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            ) : (
              <div style={{
                color: 'white',
                fontWeight: '900',
                fontSize: '20px',
                letterSpacing: '0.04em',
              }}>
                {candidateInfo.candidateName.toUpperCase()}{' '}
                <span style={{ color: '#FFB700' }}>{candidateInfo.number}</span>
              </div>
            )}
          </div>

          {/* CENTER: Navigation Links */}
          <nav style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            alignItems: 'center',
          }}>
            {[
              { label: 'Foto de Apoio', href: '#foto' },
              { label: 'Jingles', href: '#jingle' },
              { label: 'Figurinhas', href: '#figurinhas' },
              { label: 'Materiais', href: candidateInfo.driveUrl || "https://drive.google.com/drive/u/0/mobile/folders/1cHMlemCDQNAWHKkYcEnUhyDIzfh-1CZg?usp=sharing&sort=13&direction=a", isExternal: true },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#FFB700'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'; }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* RIGHT: Social Media Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {candidateInfo.socials?.instagram && (
              <a
                href={candidateInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              >
                <InstagramIcon size={17} />
              </a>
            )}

            {candidateInfo.socials?.tiktok && (
              <a
                href={candidateInfo.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              >
                <TikTokIcon size={17} />
              </a>
            )}

            {candidateInfo.socials?.facebook && (
              <a
                href={candidateInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; }}
              >
                <FacebookIcon size={17} />
              </a>
            )}

            {candidateInfo.socials?.whatsapp && (
              <a
                href={candidateInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#25D366',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MessageCircle size={17} />
              </a>
            )}
          </div>
        </div>

        {/* Legal Info Row */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '24px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#64748B',
          lineHeight: '1.6',
        }}>
          <p style={{ margin: 0 }}>
            {candidateInfo.legalText || "68.344.871/0001-66 ELEICAO 2026 JOAO PEDRO LABRIOLA CARDOZO DEPUTADO ESTADUAL"}
          </p>
        </div>
      </div>
    </footer>
  );
}
