import React, { useState, useEffect } from "react";
import Header from "../Header";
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
    <div className="min-h-screen bg-slate-50/60 flex flex-col font-sans">
      {/* ══ HEADER IDÊNTICO À HOMEPAGE COM FLOATING GLASS PILL ══ */}
      <Header
        candidateInfo={candidateInfo}
        isStudio={true}
        onBackToHome={onBackToHome}
      />

      {/* ══ STUDIO MAIN WORKSPACE (PADDING SUPERIOR PARA COMPENSAR A BARRA FLUTUANTE) ══ */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ══ COLUNA ESQUERDA: PALCO DE AJUSTE (45% / 5 cols) ══ */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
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
