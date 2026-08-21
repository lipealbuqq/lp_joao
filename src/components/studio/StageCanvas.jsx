import React, { useRef, useEffect, useCallback } from "react";
import { ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import { drawPhotoToContext, frameCache } from "../../utils/canvasHelper";

export default function StageCanvas({
  userImage,
  template,
  photoState,
  onPhotoStateChange,
  candidateInfo,
  onFileChange,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const fileInputRef = useRef(null);

  const stateRef = useRef(photoState);
  stateRef.current = photoState;

  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const initialPhotoStateRef = useRef({ x: 0, y: 0, zoom: 1 });
  const touchStartDistRef = useRef(0);
  const touchStartZoomRef = useRef(1);

  const brandBlue = candidateInfo.darkColor || "#162F87";

  // Fast direct canvas draw
  const drawStage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !template) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const width = template.width || 1080;
    const height = template.height || 1080;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    let frameImg = null;
    if (template.frameUrl && frameCache.has(template.frameUrl)) {
      frameImg = frameCache.get(template.frameUrl);
    } else if (template.frameUrl) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = template.frameUrl;
      img.onload = () => {
        frameCache.set(template.frameUrl, img);
        drawStage();
      };
    }

    drawPhotoToContext({
      ctx,
      width,
      height,
      userImage,
      frameImg,
      photoState: stateRef.current,
      isStage: true,
    });
  }, [userImage, template]);

  useEffect(() => {
    drawStage();
  }, [drawStage, photoState, template, userImage]);

  // Pointer / Mouse Drag Handlers
  const handlePointerDown = (e) => {
    if (!userImage) return;
    if (e.pointerType === "touch" && e.isPrimary === false) return;

    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    initialPhotoStateRef.current = { ...stateRef.current };

    if (e.target.setPointerCapture) {
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {}
    }
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !userImage) return;
    if (touchStartDistRef.current > 0) return; // In pinch zoom mode

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    const canvas = canvasRef.current;
    const rect = canvas ? canvas.getBoundingClientRect() : { width: 400, height: 400 };
    const scaleFactor = (template.width || 1080) / (rect.width || 400);

    const newState = {
      ...initialPhotoStateRef.current,
      x: initialPhotoStateRef.current.x + dx * scaleFactor,
      y: initialPhotoStateRef.current.y + dy * scaleFactor,
    };

    stateRef.current = newState;
    drawStage();
    onPhotoStateChange(newState);
  };

  const handlePointerUp = (e) => {
    isDraggingRef.current = false;
    if (e.target.releasePointerCapture) {
      try {
        e.target.releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  // Multi-touch Pinch to Zoom
  const handleTouchStart = (e) => {
    if (!userImage) return;
    if (e.touches.length === 2) {
      isDraggingRef.current = false;
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartDistRef.current = d;
      touchStartZoomRef.current = stateRef.current.zoom || 1;
    }
  };

  const handleTouchMove = (e) => {
    if (!userImage) return;
    if (e.touches.length === 2 && touchStartDistRef.current > 0) {
      e.preventDefault();
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = d / touchStartDistRef.current;
      const newZoom = Math.min(Math.max(0.35, touchStartZoomRef.current * ratio), 4.0);

      const newState = {
        ...stateRef.current,
        zoom: Number(newZoom.toFixed(3)),
      };
      stateRef.current = newState;
      drawStage();
      onPhotoStateChange(newState);
    }
  };

  const handleTouchEnd = (e) => {
    if (e.touches.length < 2) {
      touchStartDistRef.current = 0;
    }
  };

  // Wheel Zoom Listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onWheel = (e) => {
      if (!userImage) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.06 : -0.06;
      const currentZoom = stateRef.current.zoom || 1;
      const newZoom = Math.min(Math.max(0.35, currentZoom + delta), 4.0);

      const newState = {
        ...stateRef.current,
        zoom: Number(newZoom.toFixed(3)),
      };
      stateRef.current = newState;
      drawStage();
      onPhotoStateChange(newState);
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, [userImage, drawStage, onPhotoStateChange]);

  const handleZoomBtn = (delta) => {
    const currentZoom = stateRef.current.zoom || 1;
    const newZoom = Math.min(Math.max(0.35, currentZoom + delta), 4.0);
    const newState = { ...stateRef.current, zoom: Number(newZoom.toFixed(2)) };
    stateRef.current = newState;
    drawStage();
    onPhotoStateChange(newState);
  };

  const handleRotateBtn = () => {
    const currentRot = stateRef.current.rotation || 0;
    const newState = { ...stateRef.current, rotation: (currentRot + 90) % 360 };
    stateRef.current = newState;
    drawStage();
    onPhotoStateChange(newState);
  };

  const isStory = template?.aspectRatio === "9:16" || template?.height === 1920;
  const isPost = template?.aspectRatio === "4:5" || template?.height === 1350;
  const containerAspect = isStory ? "9 / 16" : isPost ? "4 / 5" : "1 / 1";

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* ══ PALCO INTERATIVO DE ENQUADRAMENTO ══ */}
      <div
        ref={containerRef}
        className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-[#0D1E3E] select-none touch-none cursor-grab active:cursor-grabbing flex items-center justify-center transition-all duration-300"
        style={{
          aspectRatio: containerAspect,
          maxHeight: isStory ? "540px" : isPost ? "460px" : "390px",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain block pointer-events-none"
        />

        {/* Floating Zoom & Rotate Overlay Buttons */}
        {userImage && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-md p-1.5 rounded-full border border-white/20 z-20">
            <button
              type="button"
              onClick={() => handleZoomBtn(-0.1)}
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
              title="Diminuir Zoom"
            >
              <ZoomOut size={13} />
            </button>
            <button
              type="button"
              onClick={() => handleZoomBtn(0.1)}
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
              title="Aumentar Zoom"
            >
              <ZoomIn size={13} />
            </button>
            <button
              type="button"
              onClick={handleRotateBtn}
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
              title="Girar Foto"
            >
              <RotateCw size={13} />
            </button>
          </div>
        )}
      </div>

      {/* Dica de Enquadramento */}
      <p className="text-xs sm:text-sm text-slate-500 font-medium text-center m-0">
        Arraste para enquadrar. Junte os dedos para aproximar.
      </p>

      {/* Botão Trocar Foto */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileChange}
        accept="image/*"
        className="hidden"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full py-3 px-6 rounded-full font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 hover:bg-slate-50 cursor-pointer text-center mt-1"
        style={{
          background: "white",
          color: brandBlue,
          border: `1.5px solid ${brandBlue}`,
        }}
      >
        TROCAR FOTO
      </button>
    </div>
  );
}
