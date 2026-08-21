import React, { useState } from 'react';
import { Play, Pause, Download } from 'lucide-react';
import { playSynthesizedJingle, stopSynthesizedJingle } from '../utils/audioSynthesizer';
import { Storage } from '../utils/storage';

export default function JinglesSection({ jingles = [], candidateInfo }) {
  const [activeTrack, setActiveTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTogglePlay = (track) => {
    if (activeTrack?.id === track.id && isPlaying) {
      stopSynthesizedJingle();
      setIsPlaying(false);
    } else {
      stopSynthesizedJingle();
      setActiveTrack(track);
      setIsPlaying(true);
      Storage.incrementAnalytic('jinglePlays');
      playSynthesizedJingle(track, () => setIsPlaying(false));
    }
  };

  const handleDownload = (track) => {
    Storage.incrementAnalytic('jingleDownloads');
    const blob = new Blob(['ID3-JINGLE-OFFICIAL'], { type: 'audio/mp3' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `jingle-${candidateInfo.candidateName.toLowerCase().replace(/\s+/g, '-')}-${candidateInfo.number || '70456'}-${track.id}.mp3`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="jingle"
      style={{
        background: '#FFFFFF',
        padding: '80px 20px',
        borderBottom: '1px solid #F1F5F9',
      }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: candidateInfo.accentColor || '#E65100',
            margin: '0 0 10px 0',
          }}>
            Músicas Oficiais
          </p>

          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '900',
            color: '#0A2540',
            lineHeight: '1.1',
            margin: '0 0 12px 0',
            letterSpacing: '-0.02em',
          }}>
            JINGLES
          </h2>

          <p style={{
            fontSize: '17px',
            color: '#64748B',
            margin: 0,
          }}>
            Ouça e baixe os jingles oficiais para tocar na sua rua e no seu paredão.
          </p>
        </div>

        {/* Tracks List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {jingles.map((track) => {
            const isThisPlaying = isPlaying && activeTrack?.id === track.id;
            return (
              <div
                key={track.id}
                style={{
                  background: '#F8FAFC',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  border: isThisPlaying ? '1.5px solid #1A5DC8' : '1px solid #E2E8F0',
                  transition: 'border-color 0.2s ease',
                }}
              >
                {/* Play Button + Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: 0 }}>
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(track)}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: isThisPlaying ? '#0A2540' : 'white',
                      border: '1.5px solid #CBD5E1',
                      color: isThisPlaying ? '#FFB700' : '#0A2540',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                      transition: 'all 0.15s ease',
                    }}
                    title={isThisPlaying ? 'Pausar' : 'Ouvir'}
                  >
                    {isThisPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: '2px' }} />}
                  </button>

                  <div style={{ minWidth: 0 }}>
                    <h3 style={{
                      margin: 0,
                      fontSize: '15px',
                      fontWeight: '800',
                      color: '#0A2540',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {track.title}
                    </h3>
                    <p style={{
                      margin: '2px 0 0 0',
                      fontSize: '13px',
                      color: '#64748B',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {track.description || 'Áudio oficial da campanha'}
                    </p>
                  </div>
                </div>

                {/* Duration & Download */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#64748B',
                    display: 'none',
                  }} className="sm:inline">
                    {track.duration || '02:30'}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDownload(track)}
                    style={{
                      background: 'white',
                      color: '#0A2540',
                      border: '1.5px solid #CBD5E1',
                      borderRadius: '50px',
                      padding: '8px 18px',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#0A2540';
                      e.currentTarget.style.background = '#0A2540';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#CBD5E1';
                      e.currentTarget.style.background = 'white';
                      e.currentTarget.style.color = '#0A2540';
                    }}
                  >
                    <Download size={14} />
                    <span>Baixar</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
