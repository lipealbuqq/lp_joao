/**
 * Ultra-fast Canvas Rendering Engine for João de Furão Photo Studio
 * Optimized with Cover Constraints (minimum zoom 1.0, pan clamping, zero gaps)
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

export function clampPhotoTransform({ width, height, userImage, photoState }) {
  if (!userImage || !userImage.naturalWidth || !userImage.naturalHeight) {
    return { x: 0, y: 0, zoom: 1, rotation: 0 };
  }

  // Minimum zoom is strictly 1.0 (covers 100% of the frame, no empty gaps)
  const zoom = Math.max(1.0, Math.min(3.5, photoState.zoom || 1.0));
  const rotation = photoState.rotation || 0;

  const imgAspect = userImage.naturalWidth / userImage.naturalHeight;
  const targetAspect = width / height;

  let baseW, baseH;
  if (imgAspect > targetAspect) {
    baseW = height * imgAspect;
    baseH = height;
  } else {
    baseW = width;
    baseH = width / imgAspect;
  }

  const renderedW = baseW * zoom;
  const renderedH = baseH * zoom;

  const maxOffsetX = Math.max(0, (renderedW - width) / 2);
  const maxOffsetY = Math.max(0, (renderedH - height) / 2);

  const x = Math.max(-maxOffsetX, Math.min(maxOffsetX, photoState.x || 0));
  const y = Math.max(-maxOffsetY, Math.min(maxOffsetY, photoState.y || 0));

  return { x, y, zoom, rotation };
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
    const clamped = clampPhotoTransform({ width, height, userImage, photoState });

    ctx.save();
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.translate(centerX + clamped.x, centerY + clamped.y);
    if (clamped.rotation) {
      ctx.rotate((clamped.rotation * Math.PI) / 180);
    }
    ctx.scale(clamped.zoom, clamped.zoom);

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
    ctx.fillStyle = "#F1F5F9";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "bold " + Math.round(width * 0.045) + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SUA FOTO AQUI", width / 2, height / 2);
    ctx.restore();
  }

  // 2. Draw Frame Overlay (Official Transparent PNG)
  if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
    ctx.save();
    if (isStage) {
      // Semi-transparent on stage for guiding face framing like reference
      ctx.globalAlpha = 0.55;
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
