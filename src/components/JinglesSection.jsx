import React from "react";
import { Download, ExternalLink } from "lucide-react";
import { Storage } from "../utils/storage";

export function SpotifyIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.485 17.304a.754.754 0 01-1.037.248c-2.836-1.733-6.406-2.126-10.612-1.165a.751.751 0 01-.337-1.464c4.603-1.05 8.563-.604 11.738 1.344a.754.754 0 01.248 1.037zm1.465-3.26a.94.94 0 01-1.296.31c-3.247-1.996-8.197-2.573-12.038-1.407a.942.942 0 01-.555-1.799c4.389-1.332 9.839-.687 13.579 1.6a.94.94 0 01.31 1.296zm.126-3.394C15.19 8.35 8.76 8.138 5.097 9.25a1.127 1.127 0 11-.652-2.158c4.215-1.28 11.318-1.03 15.794 1.627a1.128 1.128 0 01-1.163 1.931z"/>
    </svg>
  );
}

export default function JinglesSection({ jingles = [], candidateInfo }) {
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
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "44px" }}>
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
              color: brandBlue,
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
            Ouça no Spotify e baixe os arquivos em MP3 para tocar na sua rua e no seu paredão.
          </p>
        </div>

        {/* ══ SPOTIFY EMBEDS & DOWNLOAD CARDS ══ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jingles.map((track) => (
            <div
              key={track.id}
              className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-sm flex flex-col justify-between gap-4 transition-all duration-200 hover:shadow-md"
            >
              {/* Spotify Embed Player */}
              {track.spotifyEmbedUrl ? (
                <div className="w-full rounded-xl overflow-hidden shadow-sm">
                  <iframe
                    data-testid="embed-iframe"
                    style={{ borderRadius: "12px", border: "0", display: "block" }}
                    src={track.spotifyEmbedUrl}
                    width="100%"
                    height="152"
                    frameBorder="0"
                    allowFullScreen=""
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    title={track.title}
                  />
                </div>
              ) : (
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <h3 className="font-bold text-base text-[#162F87] m-0">{track.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 m-0">{track.description}</p>
                </div>
              )}

              {/* Action Buttons Row */}
              <div className="flex items-center gap-2.5 pt-1">
                {/* Baixar MP3 */}
                <button
                  type="button"
                  onClick={() => handleDownload(track)}
                  className="flex-1 py-3 px-4 rounded-full font-black text-xs uppercase transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-sm text-white hover:brightness-110 active:scale-[0.99]"
                  style={{
                    background: candidateInfo.accentColor || "#E65100",
                  }}
                >
                  <Download size={14} />
                  <span>Baixar MP3</span>
                </button>

                {/* Abrir no Spotify */}
                {track.spotifyTrackUrl && (
                  <a
                    href={track.spotifyTrackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-full font-bold text-xs uppercase transition-all duration-150 flex items-center justify-center gap-1.5 no-underline bg-[#1DB954] text-white hover:bg-[#1aa34a] shadow-sm active:scale-[0.99]"
                    title="Ouvir no App do Spotify"
                  >
                    <SpotifyIcon size={16} />
                    <span className="hidden sm:inline">Spotify</span>
                    <ExternalLink size={12} className="opacity-80" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
