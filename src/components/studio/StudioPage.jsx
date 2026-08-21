import React, { useState, useEffect } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import FormatPicker from "./FormatPicker";
import StageCanvas from "./StageCanvas";
import TemplateCard from "./TemplateCard";
import { preloadFrameImages } from "../../utils/canvasHelper";

export const STUDIO_FORMATS = [
  {
    id: "avatar",
    label: "AVATAR",
    name: "Avatar (1:1)",
    aspectRatio: "1:1",
    width: 1080,
    height: 1080,
    stageFrameUrl: "/molduras/avatar_1.png",
    templates: [
      { id: "avatar-1", name: "MARCA JOÃO", frameUrl: "/molduras/avatar_1.png", width: 1080, height: 1080, aspectRatio: "1:1" },
      { id: "avatar-2", name: "70456 É JOÃO", frameUrl: "/molduras/avatar_2.png", width: 1080, height: 1080, aspectRatio: "1:1" },
      { id: "avatar-3", name: "FECHADO COM JOÃO", frameUrl: "/molduras/avatar_3.png", width: 1080, height: 1080, aspectRatio: "1:1" },
    ],
  },
  {
    id: "post",
    label: "POST",
    name: "Post (4:5)",
    aspectRatio: "4:5",
    width: 1080,
    height: 1350,
    stageFrameUrl: "/molduras/feed_1.png",
    templates: [
      { id: "post-1", name: "FEED OFICIAL", frameUrl: "/molduras/feed_1.png", width: 1080, height: 1350, aspectRatio: "4:5" },
      { id: "post-2", name: "70456 É JOÃO", frameUrl: "/molduras/feed_2.png", width: 1080, height: 1080, aspectRatio: "1:1" },
      { id: "post-3", name: "FECHADO COM JOÃO", frameUrl: "/molduras/feed_3.png", width: 1080, height: 1080, aspectRatio: "1:1" },
    ],
  },
  {
    id: "story",
    label: "STORY",
    name: "Story (9:16)",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    stageFrameUrl: "/molduras/story_1.png",
    templates: [
      { id: "story-1", name: "STORY OFICIAL", frameUrl: "/molduras/story_1.png", width: 1080, height: 1920, aspectRatio: "9:16" },
      { id: "story-2", name: "STORY FALA JOÃO", frameUrl: "/molduras/story_2.png", width: 1080, height: 1920, aspectRatio: "9:16" },
      { id: "story-3", name: "STORY 70456", frameUrl: "/molduras/story_3.png", width: 1080, height: 1920, aspectRatio: "9:16" },
    ],
  },
];

export default function StudioPage({
  userImage,
  onUserImageChange,
  candidateInfo,
  onBackToHome,
}) {
  const [activeFormatId, setActiveFormatId] = useState("avatar");
  const [photoState, setPhotoState] = useState({ x: 0, y: 0, zoom: 1.0, rotation: 0 });

  const activeFormat = STUDIO_FORMATS.find((f) => f.id === activeFormatId) || STUDIO_FORMATS[0];

  // Preload all moldura frames on mount
  useEffect(() => {
    const allUrls = [];
    STUDIO_FORMATS.forEach((f) => {
      f.templates.forEach((t) => {
        if (t.frameUrl) allUrls.push(t.frameUrl);
      });
    });
    preloadFrameImages(allUrls);
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          onUserImageChange(img);
          setPhotoState({ x: 0, y: 0, zoom: 1.0, rotation: 0 });
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormatChange = (formatId) => {
    setActiveFormatId(formatId);
    setPhotoState({ x: 0, y: 0, zoom: 1.0, rotation: 0 });
  };

  const stageTemplate = {
    id: `stage-${activeFormat.id}`,
    name: activeFormat.name,
    width: activeFormat.width,
    height: activeFormat.height,
    aspectRatio: activeFormat.aspectRatio,
    frameUrl: activeFormat.stageFrameUrl,
  };

  const brandBlue = candidateInfo.darkColor || "#162F87";

  return (
    <div className="min-h-screen bg-slate-50/60 flex flex-col font-sans">
      {/* ══ STUDIO HEADER ══ */}
      <header
        className="sticky top-0 z-50 w-full px-4 sm:px-8 py-3.5 border-b border-white/10 shadow-md"
        style={{ background: brandBlue }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Voltar ao Início</span>
          </button>

          {/* Logo */}
          <div className="flex items-center">
            {candidateInfo.logoUrl ? (
              <img
                src={candidateInfo.logoUrl}
                alt={candidateInfo.candidateName}
                className="h-8 sm:h-9 w-auto object-contain"
              />
            ) : (
              <span className="text-white font-black text-sm sm:text-base">
                {candidateInfo.candidateName.toUpperCase()}{" "}
                <span style={{ color: "#FFB700" }}>{candidateInfo.number}</span>
              </span>
            )}
          </div>

          {/* WhatsApp */}
          {candidateInfo.socials?.whatsapp && (
            <a
              href={candidateInfo.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold bg-[#25D366] shadow-sm hover:brightness-105"
            >
              <MessageCircle size={14} />
              <span>Zap da Campanha</span>
            </a>
          )}
        </div>
      </header>

      {/* ══ STUDIO MAIN WORKSPACE (2 COLUNAS) ══ */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ══ COLUNA ESQUERDA: PALCO DE AJUSTE (45% / 5 cols) ══ */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 flex flex-col gap-4">
            {/* Seletor de Formatos (Pills: AVATAR | POST | STORY) */}
            <FormatPicker
              formats={STUDIO_FORMATS}
              activeFormatId={activeFormatId}
              onSelectFormat={handleFormatChange}
              brandColor={brandBlue}
              accentColor={candidateInfo.accentColor || "#E65100"}
            />

            {/* Palco com Gestos, Pan/Pinch 60 FPS e Cover Constraint */}
            <StageCanvas
              userImage={userImage}
              template={stageTemplate}
              photoState={photoState}
              onPhotoStateChange={setPhotoState}
              candidateInfo={candidateInfo}
              onFileChange={handleFileChange}
            />
          </div>

          {/* ══ COLUNA DIREITA: AS 3 OPÇÕES DE MOLDURAS (55% / 7 cols) ══ */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {activeFormat.templates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                userImage={userImage}
                photoState={photoState}
                candidateInfo={candidateInfo}
              />
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
