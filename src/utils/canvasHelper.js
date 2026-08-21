/**
 * Canvas Helper for Client-Side Photo Generation (João de Furão 70456)
 * Uses official base frames (Avatar 1:1, Feed 4:5, Story 9:16)
 * 100% Privacy Preserving — Executes entirely in the user browser.
 */

const frameImageCache = new Map();

function loadFrameImage(url) {
  if (!url) return Promise.resolve(null);
  if (frameImageCache.has(url)) {
    return Promise.resolve(frameImageCache.get(url));
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      frameImageCache.set(url, img);
      resolve(img);
    };
    img.onerror = () => {
      resolve(null);
    };
    img.src = url;
  });
}

export async function renderCampaignPhoto({
  canvas,
  userImage,
  template,
  photoState = { x: 0, y: 0, zoom: 1, rotation: 0 },
  candidateInfo = { number: "70456", candidateName: "João de Furão", roleTitle: "DEPUTADO ESTADUAL", darkColor: "#162F87" }
}) {
  if (!canvas || !template) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const targetWidth = template.width || 1080;
  const targetHeight = template.height || 1080;

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  ctx.clearRect(0, 0, targetWidth, targetHeight);

  // 1. Draw User Photo (Behind Frame)
  if (userImage && userImage.complete && userImage.naturalWidth > 0) {
    ctx.save();
    const centerX = targetWidth / 2;
    const centerY = targetHeight / 2;

    ctx.translate(centerX + (photoState.x || 0), centerY + (photoState.y || 0));
    ctx.rotate(((photoState.rotation || 0) * Math.PI) / 180);
    ctx.scale(photoState.zoom || 1, photoState.zoom || 1);

    const imgAspect = userImage.naturalWidth / userImage.naturalHeight;
    const targetAspect = targetWidth / targetHeight;

    let drawW = targetWidth;
    let drawH = targetHeight;

    if (imgAspect > targetAspect) {
      drawW = targetHeight * imgAspect;
    } else {
      drawH = targetWidth / imgAspect;
    }

    ctx.drawImage(userImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    // Placeholder Background
    ctx.save();
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, targetWidth, targetHeight);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "900 " + Math.round(targetWidth * 0.04) + "px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SUA FOTO APARECERÁ AQUI", targetWidth / 2, targetHeight / 2);
    ctx.restore();
  }

  // 2. Draw Frame Overlay (Official PNG from public)
  if (template.frameUrl) {
    const frameImg = await loadFrameImage(template.frameUrl);
    if (frameImg) {
      ctx.drawImage(frameImg, 0, 0, targetWidth, targetHeight);
    }
  }

  return canvas.toDataURL("image/png");
}
