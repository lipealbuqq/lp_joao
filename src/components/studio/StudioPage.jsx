import React, { useState, useEffect } from "react";
import Header from "../Header";
import Footer from "../Footer";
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
    stageFrameUrl: "/molduras/bora_avatar.png",
    templates: [
      { id: "avatar-bora", name: "BORA COM JOÃO", frameUrl: "/molduras/bora_avatar.png", width: 1080, height: 1080, aspectRatio: "1:1" },
      { id: "avatar-fechado", name: "FECHADO COM JOÃO", frameUrl: "/molduras/fechado_avatar.png", width: 1080, height: 1080, aspectRatio: "1:1" },
    ],
  },
  {
    id: "post",
    label: "POST",
    name: "Post (4:5)",
    aspectRatio: "4:5",
    width: 1080,
    height: 1350,
    stageFrameUrl: "/molduras/bora_feed.png",
    templates: [
      { id: "post-bora", name: "BORA COM JOÃO", frameUrl: "/molduras/bora_feed.png", width: 1080, height: 1350, aspectRatio: "4:5" },
      { id: "post-fechado", name: "FECHADO COM JOÃO", frameUrl: "/molduras/fechado_feed.png", width: 1080, height: 1350, aspectRatio: "4:5" },
    ],
  },
  {
    id: "story",
    label: "STORY",
    name: "Story (9:16)",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    stageFrameUrl: "/molduras/bora_story.png",
    templates: [
      { id: "story-bora", name: "BORA COM JOÃO", frameUrl: "/molduras/bora_story.png", width: 1080, height: 1920, aspectRatio: "9:16" },
      { id: "story-fechado", name: "FECHADO COM JOÃO", frameUrl: "/molduras/fechado_story.png", width: 1080, height: 1920, aspectRatio: "9:16" },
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
    <div className="min-h-screen bg-slate-50/70 flex flex-col font-sans">
      {/* ══ HEADER IDÊNTICO À HOMEPAGE COM FLOATING PILL NAVBAR ══ */}
      <Header
        candidateInfo={candidateInfo}
        isStudio={true}
        onBackToHome={onBackToHome}
      />

      {/* ══ HERO BANNER SUPERIOR DO STUDIO ══ */}
      <div
        className="w-full text-white pt-24 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-6 shadow-md"
        style={{
          background: `linear-gradient(135deg, ${brandBlue} 0%, #0E1F5A 100%)`,
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center sm:items-start sm:text-left sm:pl-8 lg:pl-16 gap-1.5">
          <span
            className="text-xs sm:text-sm font-black uppercase tracking-widest"
            style={{ color: "#00c2f2" }}
          >
            Campanha 2026
          </span>
          <h1
            className="m-0 text-white font-black"
            style={{
              fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(34px, 5.5vw, 56px)",
              letterSpacing: "0.03em",
              lineHeight: "1.08",
            }}
          >
            <span style={{ color: "#FFB700" }}>
              {candidateInfo.candidateName.toUpperCase()} {candidateInfo.number}
            </span>
            <br />
            FAÇA SUA FOTO DE APOIO
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl m-0 mt-2 leading-relaxed font-medium">
            Suba uma foto, escolha avatar, post ou story e baixe as artes oficiais para espalhar a campanha de João de Furão {candidateInfo.number}.
          </p>
        </div>
      </div>

      {/* ══ STUDIO MAIN WORKSPACE (2 COLUNAS) ══ */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ══ COLUNA ESQUERDA: PALCO DE AJUSTE (45% / 5 cols) ══ */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4">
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

          {/* ══ COLUNA DIREITA: AS OPÇÕES DE MOLDURAS (55% / 7 cols) ══ */}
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

      {/* ══ RODAPÉ OFICIAL DA CAMPANHA ══ */}
      <Footer candidateInfo={candidateInfo} />
    </div>
  );
}
