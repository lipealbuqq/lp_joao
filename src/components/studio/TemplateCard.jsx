import React, { useRef, useEffect, useState } from 'react';
import { Download, Share2, Check } from 'lucide-react';
import { renderCampaignPhoto } from '../../utils/canvasHelper';
import { Storage } from '../../utils/storage';

export default function TemplateCard({
  template,
  userImage,
  photoState,
  candidateInfo
}) {
  const previewCanvasRef = useRef(null);
  const [dataUrl, setDataUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (previewCanvasRef.current && template) {
      renderCampaignPhoto({
        canvas: previewCanvasRef.current,
        userImage,
        template,
        photoState,
        candidateInfo
      }).then((url) => {
        if (isMounted) setDataUrl(url);
      });
    }
    return () => { isMounted = false; };
  }, [template, userImage, photoState, candidateInfo]);

  const handleDownload = async () => {
    Storage.incrementAnalytic('photosCreated');
    let url = dataUrl;
    if (!url && previewCanvasRef.current) {
      url = previewCanvasRef.current.toDataURL('image/png');
    }
    if (!url) return;

    const link = document.createElement('a');
    link.download = `foto-apoio-${template.id}-${candidateInfo.number || '70456'}.png`;
    link.href = url;
    link.click();
  };

  const handleShare = async () => {
    Storage.incrementAnalytic('sharesCount');
    let url = dataUrl;
    if (!url && previewCanvasRef.current) {
      url = previewCanvasRef.current.toDataURL('image/png');
    }

    if (navigator.share && url) {
      try {
        const response = await fetch(url);
        const blob = await response.blob();
        const file = new File([blob], `apoio-${candidateInfo.number || '70456'}.png`, { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `Meu apoio a ${candidateInfo.candidateName} ${candidateInfo.number}`,
            text: `Eu apoio ${candidateInfo.candidateName} ${candidateInfo.number}! Faça sua foto também.`,
            files: [file]
          });
          return;
        } else {
          await navigator.share({
            title: `Meu apoio a ${candidateInfo.candidateName} ${candidateInfo.number}`,
            text: `Eu apoio ${candidateInfo.candidateName} ${candidateInfo.number}!`,
            url: window.location.href
          });
          return;
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.warn('Share fallback:', err);
        }
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      handleDownload();
    }
  };

  const isStory = template?.aspectRatio === "9:16" || template?.height === 1920;
  const isFeed = template?.aspectRatio === "4:5" || template?.height === 1350;
  const cardAspectRatio = isStory ? "9 / 16" : isFeed ? "4 / 5" : "1 / 1";
  const maxHeight = isStory ? "340px" : isFeed ? "290px" : "250px";

  return (
    <div style={{
      background: '#FFFFFF',
      borderRadius: '16px',
      padding: '20px',
      border: '1px solid #E2E8F0',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      width: '100%',
      maxWidth: '320px',
      margin: '0 auto',
    }}>
      {/* Template Title */}
      <h3 style={{
        margin: 0,
        fontSize: '15px',
        fontWeight: '800',
        color: '#0A2540',
        textTransform: 'uppercase',
        letterSpacing: '0.03em',
      }}>
        {template.name}
      </h3>

      {/* Frame Preview */}
      <div style={{
        width: '100%',
        aspectRatio: cardAspectRatio,
        maxHeight: maxHeight,
        background: '#0B1E36',
        borderRadius: '12px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <canvas
          ref={previewCanvasRef}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>

      {/* Actions */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginTop: '2px',
      }}>
        <button
          type="button"
          onClick={handleDownload}
          style={{
            width: '100%',
            padding: '12px 16px',
            background: candidateInfo.accentColor || '#E65100',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            fontSize: '13px',
            fontWeight: '800',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            letterSpacing: '0.04em',
            transition: 'opacity 0.15s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.9'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
        >
          <Download size={15} />
          BAIXAR PNG
        </button>

        <button
          type="button"
          onClick={handleShare}
          style={{
            width: '100%',
            padding: '10px 16px',
            background: 'white',
            color: '#334155',
            border: '1.5px solid #CBD5E1',
            borderRadius: '50px',
            fontSize: '12px',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#0A2540';
            e.currentTarget.style.color = '#0A2540';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#CBD5E1';
            e.currentTarget.style.color = '#334155';
          }}
        >
          {copied ? (
            <>
              <Check size={14} color="#16a34a" />
              <span style={{ color: '#16a34a' }}>Link Copiado!</span>
            </>
          ) : (
            <>
              <Share2 size={14} />
              COMPARTILHAR
            </>
          )}
        </button>
      </div>
    </div>
  );
}
