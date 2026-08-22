import React, { useRef, useState } from "react";
import { Camera } from "lucide-react";

export default function PhotoGenerator({ candidateInfo, onPhotoSelected }) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        if (onPhotoSelected) {
          onPhotoSelected(img);
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <section
      id="foto"
      style={{
        background: candidateInfo.darkColor || "#162F87",
        padding: "84px 20px 92px",
        borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
        />

        {/* Section Intro */}
        <p
          style={{
            fontSize: "13px",
            fontWeight: "800",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#00c2f2",
            margin: "0 0 10px 0",
          }}
        >
          Campanha 2026
        </p>

        <h2
          className="section-head-title"
          style={{
            fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(34px, 5.5vw, 56px)",
            color: "#FFB700",
            letterSpacing: "0.03em",
            lineHeight: "1.1",
            margin: "0 0 14px 0",
          }}
        >
          CRIE SUA FOTO DE APOIO
        </h2>

        <p
          style={{
            fontSize: "clamp(15px, 2vw, 18px)",
            color: "rgba(255, 255, 255, 0.85)",
            maxWidth: "580px",
            margin: "0 auto 40px",
            lineHeight: "1.5",
            fontWeight: "500",
          }}
        >
          Envie sua foto e gere artes oficiais de {candidateInfo.candidateName} para compartilhar nas redes sociais.
        </p>

        {/* Upload Action Box (Branco quase transparente com borda branca nítida) */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          style={{
            background: isDragOver
              ? "rgba(255, 255, 255, 0.12)"
              : "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: isDragOver
              ? "2px dashed #FFB700"
              : "2px dashed rgba(255, 255, 255, 0.85)",
            borderRadius: "28px",
            padding: "54px 24px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "22px",
            boxShadow:
              "0 20px 50px -10px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
          }}
        >
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.25)",
              border: "2px solid rgba(255, 255, 255, 0.9)",
              color: "#FFB700",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)",
            }}
          >
            <Camera size={28} />
          </div>

          <div>
            <h3
              style={{
                margin: "0 0 8px 0",
                fontSize: "20px",
                fontWeight: "800",
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              Escolha sua foto
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.9)",
                fontWeight: "500",
              }}
            >
              Arraste sua imagem para cá ou clique no botão abaixo
            </p>
          </div>

          <button
            type="button"
            style={{
              background: candidateInfo.accentColor || "#E65100",
              color: "white",
              border: "none",
              borderRadius: "50px",
              padding: "16px 56px",
              fontSize: "15px",
              fontWeight: "800",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(230, 81, 0, 0.45)",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 30px rgba(230, 81, 0, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(230, 81, 0, 0.45)";
            }}
          >
            ESCOLHER FOTO
          </button>
        </div>
      </div>
    </section>
  );
}
