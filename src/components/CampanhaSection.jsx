import React, { useState, useEffect } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";

export default function CampanhaSection({ candidateInfo }) {
  const instagramUrl = candidateInfo.socials?.instagram || "https://www.instagram.com/joaodefurao/";
  
  // 7 Posts padrão de feed
  const defaultFeedPosts = [
    { id: "1", src: "/instagram/post1.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "2", src: "/instagram/post2.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "3", src: "/instagram/post3.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "4", src: "/instagram/post4.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "5", src: "/instagram/post5.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "6", src: "/instagram/post6.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
    { id: "7", src: "/instagram/post7.png", title: "Publicação do Feed — Campanha 70456", permalink: instagramUrl },
  ];

  const [posts, setPosts] = useState(defaultFeedPosts);
  const [loading, setLoading] = useState(false);

  // Auto-fetch dos últimos 7 posts do Instagram caso o token ou endpoint esteja configurado
  useEffect(() => {
    async function fetchInstagramFeed() {
      const token = candidateInfo.instagramToken;
      const customApiUrl = candidateInfo.instagramFeedApi;

      if (!token && !customApiUrl) return;

      try {
        setLoading(true);
        let endpoint = customApiUrl;
        if (!endpoint && token) {
          endpoint = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=7&access_token=${token}`;
        }

        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          const items = data.data || data.items || data;
          if (Array.isArray(items) && items.length > 0) {
            const mapped = items.slice(0, 7).map((item, idx) => ({
              id: item.id || `post-${idx}`,
              src: item.media_url || item.thumbnail_url || item.image || `/instagram/post${idx + 1}.png`,
              title: item.caption || "Novo post no feed @joaodefurao",
              permalink: item.permalink || item.url || instagramUrl,
            }));
            setPosts(mapped);
          }
        }
      } catch (err) {
        console.warn("Instagram auto-fetch fallback ativo:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchInstagramFeed();
  }, [candidateInfo.instagramToken, candidateInfo.instagramFeedApi]);

  // Duplicar posts para garantir o loop infinito fluido
  const duplicatedPosts = [...posts, ...posts];

  return (
    <section
      id="campanha"
      className="w-full bg-white py-16 sm:py-20 border-b border-slate-100 overflow-hidden relative"
    >
      <style>{`
        @keyframes scroll-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .infinite-instagram-scroll {
          animation: scroll-infinite 30s linear infinite;
        }

        .infinite-instagram-scroll:hover {
          animation-play-state: paused;
        }

        .instagram-scroll-mask {
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
        }
      `}</style>

      {/* ══ HEADER DA SEÇÃO ══ */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEFE6] text-[#E65100] text-xs font-black uppercase tracking-widest mb-3">
          <InstagramIcon size={14} color="#E65100" />
          <span>Últimos Posts do Feed</span>
        </div>

        <h2
          style={{
            fontFamily: "'Tusker Grotesk', 'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: "500",
            letterSpacing: "0.03em",
            color: candidateInfo.darkColor || "#162F87",
            lineHeight: "1.1",
            margin: "0 0 12px 0",
          }}
        >
          @JOAODEFURAO
        </h2>

        <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
          Acompanhe as publicações mais recentes do feed, comícios, novidades e atos de campanha.
        </p>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-white text-sm font-extrabold shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
            boxShadow: "0 4px 18px rgba(220, 39, 67, 0.35)",
          }}
        >
          <InstagramIcon size={17} color="#FFFFFF" />
          <span>Seguir @joaodefurao</span>
          <ExternalLink size={14} className="opacity-80" />
        </a>
      </div>

      {/* ══ GALERIA DE PONTA A PONTA (INFINITE SCROLL) ══ */}
      <div className="w-full relative py-4">
        <div className="instagram-scroll-mask w-full">
          <div className="infinite-instagram-scroll flex gap-4 sm:gap-6 w-max">
            {duplicatedPosts.map((post, idx) => (
              <a
                key={`${post.id}-${idx}`}
                href={post.permalink || instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex-shrink-0 w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-md border border-slate-200/80 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <img
                  src={post.src}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Overlay no Hover com Ícone do Instagram */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <InstagramIcon size={16} color="#FFB700" />
                    <span className="text-xs font-bold tracking-wide">@joaodefurao</span>
                  </div>
                  <p className="text-xs font-medium text-white/90 line-clamp-2">
                    {post.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
