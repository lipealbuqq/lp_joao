import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Download, Volume2 } from "lucide-react";
import { Storage } from "../utils/storage";

export default function JinglesSection({ jingles = [], candidateInfo }) {
  const [activeTrack, setActiveTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleTogglePlay = (track) => {
    if (activeTrack?.id === track.id && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(track.fileUrl || `/jingles/${track.id}.mp3`);
      audioRef.current = audio;
      
      audio.onended = () => {
        setIsPlaying(false);
      };
      
      audio.onerror = (e) => {
        console.warn("Audio playback error:", e);
        setIsPlaying(false);
      };

      audio.play().then(() => {
        setActiveTrack(track);
        setIsPlaying(true);
        Storage.incrementAnalytic("jinglePlays");
      }).catch((err) => {
        console.warn("Play failed:", err);
      });
    }
  };

  const handleDownload = (track) => {
    Storage.incrementAnalytic("jingleDownloads");
    const link = document.createElement("a");
    link.href = track.fileUrl || `/jingles/${track.id}.mp3`;
    link.download = `${track.title.replace(/[^a-zA-Z0-9_-]/g, "_")}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const brandBlue = candidateInfo.darkColor || "#162F87";

  return (
    <section
      id="jingle"
      style={{
        background: "#FFFFFF",
        padding: "80px 20px",
        borderBottom: "1px solid #F1F5F9",
      }}
    >
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{
            fontSize: "13px",
            fontWeight: "800",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: candidateInfo.accentColor || "#E65100",
            margin: "0 0 10px 0",
          }}>
            Músicas Oficiais
          </p>

          <h2
            className="section-head-title"
            style={{
              fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(32px, 5.5vw, 50px)",
              color: "#162F87",
              letterSpacing: "0.03em",
              lineHeight: "1.1",
              margin: "0 0 12px 0",
            }}
          >
            JINGLES
          </h2>

          <p style={{
            fontSize: "17px",
            color: "#64748B",
            margin: 0,
          }}>
            Ouça e baixe os jingles oficiais para tocar na sua rua e no seu paredão.
          </p>
        </div>

        {/* Tracks List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {jingles.map((track) => {
            const isThisPlaying = isPlaying && activeTrack?.id === track.id;
            return (
              <div
                key={track.id}
                style={{
                  background: isThisPlaying ? "#F0F5FF" : "#F8FAFC",
                  borderRadius: "16px",
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  border: isThisPlaying ? `1.5px solid ${brandBlue}` : "1px solid #E2E8F0",
                  boxShadow: isThisPlaying ? "0 4px 16px rgba(22, 47, 135, 0.08)" : "none",
                  transition: "all 0.2s ease",
                }}
              >
                {/* Play Button + Title */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: 1, minWidth: 0 }}>
                  <button
                    type="button"
                    onClick={() => handleTogglePlay(track)}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      background: isThisPlaying ? brandBlue : "white",
                      border: isThisPlaying ? "none" : "1.5px solid #CBD5E1",
                      color: isThisPlaying ? "#FFB700" : brandBlue,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      flexShrink: 0,
                      boxShadow: isThisPlaying ? "0 4px 12px rgba(22, 47, 135, 0.25)" : "0 2px 6px rgba(0,0,0,0.04)",
                      transition: "all 0.15s ease",
                    }}
                    title={isThisPlaying ? "Pausar" : "Ouvir"}
                  >
                    {isThisPlaying ? <Pause size={20} /> : <Play size={20} style={{ marginLeft: "3px" }} />}
                  </button>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <h3 style={{
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: "800",
                        color: brandBlue,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}>
                        {track.title}
                      </h3>
                      {isThisPlaying && (
                        <span style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          background: "#E0ECFF",
                          color: brandBlue,
                          fontSize: "11px",
                          fontWeight: "800",
                          padding: "2px 8px",
                          borderRadius: "50px",
                        }}>
                          <Volume2 size={12} />
                          TOCANDO
                        </span>
                      )}
                    </div>
                    <p style={{
                      margin: "3px 0 0 0",
                      fontSize: "13px",
                      color: "#64748B",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      {track.description || "Áudio oficial da campanha"}
                    </p>
                  </div>
                </div>

                {/* Duration & Download */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
                  <span style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: "#64748B",
                    display: "none",
                  }} className="sm:inline">
                    {track.duration || "01:54"}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDownload(track)}
                    style={{
                      background: "white",
                      color: brandBlue,
                      border: `1.5px solid ${brandBlue}`,
                      borderRadius: "50px",
                      padding: "9px 20px",
                      fontSize: "13px",
                      fontWeight: "800",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.15s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = brandBlue;
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "white";
                      e.currentTarget.style.color = brandBlue;
                    }}
                  >
                    <Download size={15} />
                    <span>Baixar MP3</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
