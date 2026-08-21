/**
 * Ultra-fast Canvas Rendering Engine for João de Furão Photo Studio
 * Optimized for 60 FPS gesture manipulation, zero-lag pinch zoom & pan
 */

export const frameCache = new Map();

export function getOrLoadFrame(url) {
  if (!url) return null;
  if (frameCache.has(url)) return frameCache.get(url);

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = url;
  img.onload = () => {
    frameCache.set(url, img);
  };
  return null;
}

export function drawPhotoToContext({
  ctx,
  width,
  height,
  userImage,
  frameImg,
  photoState = { x: 0, y: 0, zoom: 1, rotation: 0 },
  isStage = false,
}) {
  ctx.clearRect(0, 0, width, height);

  // 1. Draw User Image with Pan and Zoom
  if (userImage && userImage.complete && userImage.naturalWidth > 0) {
    ctx.save();
    const centerX = width / 2;
    const centerY = height / 2;

    // Scale translation by coordinate space
    ctx.translate(centerX + (photoState.x || 0), centerY + (photoState.y || 0));
    if (photoState.rotation) {
      ctx.rotate((photoState.rotation * Math.PI) / 180);
    }
    const zoom = photoState.zoom || 1;
    ctx.scale(zoom, zoom);

    const imgAspect = userImage.naturalWidth / userImage.naturalHeight;
    const targetAspect = width / height;

    let drawW = width;
    let drawH = height;

    if (imgAspect > targetAspect) {
      drawW = height * imgAspect;
    } else {
      drawH = width / imgAspect;
    }

    ctx.drawImage(userImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    // Clean neutral background placeholder
    ctx.save();
    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#64748B";
    ctx.font = "bold " + Math.round(width * 0.04) + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SUA FOTO AQUI", width / 2, height / 2);
    ctx.restore();
  }

  // 2. Draw Frame Overlay (Official Transparent PNG)
  if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
    ctx.save();
    if (isStage) {
      // On stage, render with opacity/clarity to easily frame
      ctx.globalAlpha = 0.95;
    }
    ctx.drawImage(frameImg, 0, 0, width, height);
    ctx.restore();
  }
}

export async function exportHighResPhoto({ userImage, template, photoState }) {
  const width = template.width || 1080;
  const height = template.height || 1080;

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext("2d", { willReadFrequently: false });

  let frameImg = null;
  if (template.frameUrl) {
    if (frameCache.has(template.frameUrl)) {
      frameImg = frameCache.get(template.frameUrl);
    } else {
      frameImg = await new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          frameCache.set(template.frameUrl, img);
          resolve(img);
        };
        img.onerror = () => resolve(null);
        img.src = template.frameUrl;
      });
    }
  }

  drawPhotoToContext({
    ctx,
    width,
    height,
    userImage,
    frameImg,
    photoState,
    isStage: false,
  });

  return offscreen.toDataURL("image/png", 1.0);
}

export function preloadFrameImages(urls = []) {
  if (!Array.isArray(urls)) return;
  urls.forEach((url) => {
    if (!url || frameCache.has(url)) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      frameCache.set(url, img);
    };
    img.src = url;
  });
}
