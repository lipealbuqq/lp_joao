import React, { useRef, useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { renderCampaignPhoto } from '../../utils/canvasHelper';

export default function StageCanvas({
  userImage,
  template,
  photoState,
  onPhotoStateChange,
  candidateInfo,
  onFileChange
}) {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (canvasRef.current && template) {
      renderCampaignPhoto({
        canvas: canvasRef.current,
        userImage,
        template,
        photoState,
        candidateInfo
      });
    }
  }, [userImage, template, photoState, candidateInfo]);

  const handleStart = (clientX, clientY) => {
    if (!userImage) return;
    setIsDragging(true);
    setDragStart({
      x: clientX - photoState.x,
      y: clientY - photoState.y
    });
  };

  const handleMove = (clientX, clientY) => {
    if (!isDragging || !userImage) return;
    onPhotoStateChange({
      ...photoState,
      x: clientX - dragStart.x,
      y: clientY - dragStart.y
    });
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const handleZoom = (delta) => {
    onPhotoStateChange({
      ...photoState,
      zoom: Math.min(Math.max(0.4, Number((photoState.zoom + delta).toFixed(2))), 3.5)
    });
  };

  const handleRotate = () => {
    onPhotoStateChange({
      ...photoState,
      rotation: (photoState.rotation + 90) % 360
    });
  };

  const isStory = template?.aspectRatio === "9:16" || template?.height === 1920;
  const isFeed = template?.aspectRatio === "4:5" || template?.height === 1350;
  const containerAspectRatio = isStory ? "9 / 16" : isFeed ? "4 / 5" : "1 / 1";
  const maxHeight = isStory ? "460px" : isFeed ? "410px" : "360px";

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '14px',
      width: '100%',
      maxWidth: '380px',
    }}>
      {/* Interactive Frame */}
      <div
        style={{
          width: '100%',
          aspectRatio: containerAspectRatio,
          maxHeight: maxHeight,
          background: '#0B1E36',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '2px solid #E2E8F0',
          cursor: userImage ? (isDragging ? 'grabbing' : 'grab') : 'default',
          touchAction: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => {
          if (e.touches.length === 1) {
            handleStart(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 1) {
            handleMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={handleEnd}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>

      {/* Discrete instruction text */}
      <p style={{
        fontSize: '13px',
        color: '#64748B',
        textAlign: 'center',
        margin: 0,
        fontWeight: '500',
      }}>
        Arraste para enquadrar. Use os dedos para aproximar.
      </p>

      {/* Zoom / Rotate Controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <button
          type="button"
          onClick={() => handleZoom(-0.1)}
          title="Diminuir Zoom"
          style={{
            background: 'white',
            border: '1px solid #CBD5E1',
            borderRadius: '8px',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            color: '#334155',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          <ZoomOut size={15} />
        </button>

        <button
          type="button"
          onClick={() => handleZoom(0.1)}
          title="Aumentar Zoom"
          style={{
            background: 'white',
            border: '1px solid #CBD5E1',
            borderRadius: '8px',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            color: '#334155',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          <ZoomIn size={15} />
        </button>

        <button
          type="button"
          onClick={handleRotate}
          title="Girar 90°"
          style={{
            background: 'white',
            border: '1px solid #CBD5E1',
            borderRadius: '8px',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            color: '#334155',
            fontSize: '13px',
            fontWeight: '600',
          }}
        >
          <RotateCw size={15} />
        </button>
      </div>

      {/* Change Photo Button */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileChange}
        accept="image/*"
        style={{ display: 'none' }}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        style={{
          width: '100%',
          maxWidth: '280px',
          padding: '10px 20px',
          borderRadius: '50px',
          border: '1.5px solid #CBD5E1',
          background: 'white',
          color: '#334155',
          fontSize: '14px',
          fontWeight: '700',
          cursor: 'pointer',
          marginTop: '4px',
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
        Trocar foto
      </button>
    </div>
  );
}
