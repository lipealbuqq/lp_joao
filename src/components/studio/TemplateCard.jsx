import React, { useRef, useEffect, useCallback, useState } from "react";
import { Download, Share2, Check } from "lucide-react";
import { drawPhotoToContext, frameCache, exportHighResPhoto } from "../../utils/canvasHelper";
import { Storage } from "../../utils/storage";

export default function TemplateCard({
  template,
  userImage,
  photoState,
  candidateInfo,
}) {
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const brandBlue = candidateInfo.darkColor || "#162F87";
  const accentColor = candidateInfo.accentColor || "#E65100";

  // Fast direct render
  const drawCard = useCallback(() => {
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
        drawCard();
      };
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
  }, [userImage, template, photoState]);

  useEffect(() => {
    drawCard();
  }, [drawCard]);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      Storage.incrementAnalytic("photosCreated");
      const dataUrl = await exportHighResPhoto({ userImage, template, photoState });
      if (!dataUrl) return;

      const link = document.createElement("a");
      link.download = `${template.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}-joao-70456.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.warn("Download error:", err);
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    try {
      Storage.incrementAnalytic("sharesCount");
      const dataUrl = await exportHighResPhoto({ userImage, template, photoState });
      if (!dataUrl) return;

      if (navigator.share) {
        try {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          const file = new File([blob], `apoio-joao-70456.png`, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: `Meu apoio a João de Furão 70456`,
              text: `Faça sua foto oficial de apoio a João de Furão 70456!`,
              files: [file],
            });
            return;
          }
        } catch (shareErr) {
          if (shareErr.name !== "AbortError") {
            console.warn("Share fallback:", shareErr);
          }
        }
      }

      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      handleDownload();
    }
  };

  const isStory = template?.aspectRatio === "9:16" || template?.height === 1920;
  const isPost = template?.aspectRatio === "4:5" || template?.height === 1350;
  const cardAspect = isStory ? "9 / 16" : isPost ? "4 / 5" : "1 / 1";

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col gap-4 w-full transition-all duration-200">
      {/* Top Title in bold uppercase */}
      <h3 className="m-0 text-sm sm:text-base font-black uppercase tracking-wider text-[#162F87]">
        {template.name}
      </h3>

      {/* Canvas Display */}
      <div
        className="w-full relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#0D1E3E] border border-slate-100 flex items-center justify-center"
        style={{
          aspectRatio: cardAspect,
          maxHeight: isStory ? "600px" : isPost ? "480px" : "400px",
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain block"
        />
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-col gap-2.5 w-full">
        {/* BAIXAR PNG */}
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="w-full py-3.5 px-6 rounded-full font-black text-xs sm:text-sm tracking-wider uppercase text-white transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:brightness-110 active:scale-[0.99]"
          style={{
            background: accentColor,
            boxShadow: `0 4px 16px ${accentColor}40`,
          }}
        >
          <Download size={16} />
          <span>{downloading ? "GERANDO PNG..." : "BAIXAR PNG"}</span>
        </button>

        {/* COMPARTILHAR */}
        <button
          type="button"
          onClick={handleShare}
          className="w-full py-3 px-6 rounded-full font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer bg-white hover:bg-slate-50 active:scale-[0.99]"
          style={{
            color: brandBlue,
            border: `1.5px solid ${brandBlue}`,
          }}
        >
          {copied ? (
            <>
              <Check size={16} color="#16a34a" />
              <span className="text-emerald-600">LINK COPIADO!</span>
            </>
          ) : (
            <>
              <Share2 size={16} />
              <span>COMPARTILHAR</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
