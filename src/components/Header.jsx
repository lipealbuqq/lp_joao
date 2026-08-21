import React, { useState } from "react";
import { Menu, X, MessageCircle, ArrowLeft } from "lucide-react";

export function GoogleDriveIcon({ size = 15, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 87.3 78"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
      <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
      <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
      <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
    </svg>
  );
}

export default function Header({ candidateInfo, isStudio = false, onBackToHome }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const driveUrl = candidateInfo.driveUrl || "https://drive.google.com/drive/folders/campanha-furao";

  const navItems = [
    { label: "Foto de Apoio", href: "/#foto" },
    { label: "Jingles", href: "/#jingle" },
    { label: "Figurinhas", href: "/#figurinhas" },
    { label: "Materiais", href: driveUrl, isDrive: true, isExternal: true },
  ];

  const handleNavClick = (e, item) => {
    if (isStudio && !item.isExternal && onBackToHome) {
      e.preventDefault();
      onBackToHome();
      setTimeout(() => {
        const target = document.querySelector(item.href.replace("/", ""));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const handleLogoClick = (e) => {
    if (isStudio && onBackToHome) {
      e.preventDefault();
      onBackToHome();
    }
  };

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 w-full px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* ══ FLOATING GLASS PILL NAVBAR ══ */}
        <div
          className="pointer-events-auto w-full flex items-center justify-between gap-3 sm:gap-4 px-3 sm:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-300 shadow-2xl"
          style={{
            background: "rgba(22, 47, 135, 0.78)",
            backdropFilter: "blur(20px) saturate(190%)",
            WebkitBackdropFilter: "blur(20px) saturate(190%)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            boxShadow: "0 12px 36px -4px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(22, 47, 135, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
          }}
        >
          {/* LEFT: Seta Clean no Mobile + Logo Oficial */}
          <div className="flex items-center gap-2">
            {isStudio && (
              <button
                type="button"
                onClick={onBackToHome}
                className="flex md:hidden items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer border-0 transition-colors"
                title="Voltar ao Início"
              >
                <ArrowLeft size={18} />
              </button>
            )}

            <a
              href="/"
              onClick={handleLogoClick}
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
          </div>

          {/* CENTER: Desktop Navigation Menu (Pills com Hover) */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white/90 no-underline text-xs lg:text-sm font-semibold tracking-normal transition-all duration-150 hover:text-[#FFB700] hover:bg-white/10"
              >
                <span>{item.label}</span>
                {item.isDrive && <GoogleDriveIcon size={15} />}
              </a>
            ))}
          </nav>

          {/* RIGHT: Actions (WhatsApp CTA + Mobile Hamburger) */}
          <div className="flex items-center gap-2">
            {candidateInfo.socials?.whatsapp && (
              <a
                href={candidateInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 text-white no-underline px-3 sm:px-4 py-2 rounded-full text-xs font-extrabold shadow-md transition-all duration-150 whitespace-nowrap hover:-translate-y-0.5"
                style={{
                  background: "#25D366",
                  boxShadow: "0 3px 12px rgba(37, 211, 102, 0.35)",
                }}
              >
                <MessageCircle size={14} />
                <span className="hidden sm:inline">Zap da Campanha</span>
                <span className="sm:hidden">Zap</span>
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
                key={item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavClick(e, item);
                }}
                className="inline-flex items-center justify-between text-white/95 no-underline text-sm font-semibold py-2.5 px-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                <span>{item.label}</span>
                {item.isDrive && <GoogleDriveIcon size={16} />}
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
