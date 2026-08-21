import React, { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

export default function Header({ candidateInfo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Foto de Apoio", href: "#foto" },
    { label: "Jingles", href: "#jingle" },
    { label: "Figurinhas", href: "#figurinhas" },
    { label: "Campanha", href: "#campanha" },
  ];

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 w-full px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* ══ FLOATING GLASS PILL NAVBAR ══ */}
        <div
          className="pointer-events-auto w-full flex items-center justify-between gap-4 px-4 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-300 shadow-2xl"
          style={{
            background: "rgba(22, 47, 135, 0.78)",
            backdropFilter: "blur(20px) saturate(190%)",
            WebkitBackdropFilter: "blur(20px) saturate(190%)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            boxShadow: "0 12px 36px -4px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(22, 47, 135, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
          }}
        >
          {/* LEFT: Logo Oficial */}
          <a
            href="/"
            className="flex items-center no-underline shrink-0 group"
          >
            {candidateInfo.logoUrl ? (
              <img
                src={candidateInfo.logoUrl}
                alt={`${candidateInfo.candidateName} ${candidateInfo.number}`}
                style={{
                  height: "36px",
                  width: "auto",
                  maxWidth: "180px",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            ) : (
              <div className="flex items-baseline gap-1.5 text-white font-black text-base tracking-wide">
                <span>{candidateInfo.candidateName.toUpperCase()}</span>
                <span style={{ color: "#FFB700" }}>{candidateInfo.number}</span>
              </div>
            )}
          </a>

          {/* CENTER: Desktop Navigation Menu (Pills com Hover) */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-1.5 rounded-full text-white/90 no-underline text-xs lg:text-sm font-semibold tracking-normal transition-all duration-150 hover:text-[#FFB700] hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* RIGHT: Actions (WhatsApp CTA + Mobile Hamburger) */}
          <div className="flex items-center gap-2.5">
            {candidateInfo.socials?.whatsapp && (
              <a
                href={candidateInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 text-white no-underline px-4 py-2 rounded-full text-xs font-extrabold shadow-md transition-all duration-150 whitespace-nowrap hover:-translate-y-0.5"
                style={{
                  background: "#25D366",
                  boxShadow: "0 3px 12px rgba(37, 211, 102, 0.35)",
                }}
              >
                <MessageCircle size={14} />
                <span>Zap da Campanha</span>
              </a>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="flex md:hidden items-center justify-center p-1.5 text-white bg-white/10 hover:bg-white/20 rounded-full border-0 cursor-pointer transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* ══ MOBILE MENU DROPDOWN (CARD FLUTUANTE EM VIDRO) ══ */}
        {mobileMenuOpen && (
          <div
            className="pointer-events-auto flex md:hidden flex-col gap-2 mt-2 w-full p-4 rounded-3xl animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl"
            style={{
              background: "rgba(14, 31, 90, 0.92)",
              backdropFilter: "blur(24px) saturate(190%)",
              WebkitBackdropFilter: "blur(24px) saturate(190%)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 16px 40px -6px rgba(0, 0, 0, 0.45)",
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/95 no-underline text-sm font-semibold py-2.5 px-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}

            {candidateInfo.socials?.whatsapp && (
              <a
                href={candidateInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-white no-underline py-3 px-4 rounded-full text-xs font-bold mt-2"
                style={{
                  background: "#25D366",
                  boxShadow: "0 4px 14px rgba(37, 211, 102, 0.3)",
                }}
              >
                <MessageCircle size={15} />
                <span>Entrar no Zap da Campanha</span>
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
