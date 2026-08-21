import React, { useState, useEffect } from "react";
import { ExternalLink, RefreshCw, Heart } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";

export default function CampanhaSection({ candidateInfo }) {
  const instagramUrl = candidateInfo.socials?.instagram || "https://www.instagram.com/joaodefurao/";
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLiveInstagramFeed() {
      try {
        setLoading(true);
        const res = await fetch("/api/instagram-feed");
        if (res.ok) {
          const json = await res.json();
          const edges = json?.data?.user?.edge_owner_to_timeline_media?.edges;
          if (Array.isArray(edges) && edges.length > 0) {
            const mapped = edges.slice(0, 7).map((edge, idx) => {
              const node = edge.node;
              const caption = node.edge_media_to_caption?.edges?.[0]?.node?.text || "Publicação Oficial @joaodefurao";
              const permalink = node.shortcode ? `https://www.instagram.com/p/${node.shortcode}/` : instagramUrl;
              const rawImg = node.display_url || node.thumbnail_src;
              const proxiedImg = rawImg ? `/api/instagram-image?url=${encodeURIComponent(rawImg)}` : "";

              return {
                id: node.id || `live-post-${idx}`,
                src: proxiedImg,
                rawSrc: rawImg,
                title: caption,
                permalink: permalink,
                likes: node.edge_liked_by?.count || node.edge_media_preview_like?.count,
                comments: node.edge_media_to_comment?.count,
              };
            });
            setPosts(mapped);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn("Live Instagram Feed fetch:", err);
      } finally {
        setLoading(false);
      }
    }

    loadLiveInstagramFeed();
  }, [instagramUrl]);

  const displayPosts = posts.length > 0 ? posts : [];
  const duplicatedPosts = displayPosts.length > 0 ? [...displayPosts, ...displayPosts] : [];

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
          animation: scroll-infinite 32s linear infinite;
        }

        .infinite-instagram-scroll:hover {
          animation-play-state: paused;
        }

        .instagram-scroll-mask {
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
        }
      `}</style>

      {/* ══ HEADER DA SEÇÃO ══ */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFEFE6] text-[#E65100] text-xs font-black uppercase tracking-widest mb-3">
          <InstagramIcon size={14} color="#E65100" />
          <span>Últimos 7 Posts do Feed</span>
        </div>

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
          @JOAODEFURAO
        </h2>

        <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
          Acompanhe em tempo real as 7 postagens mais recentes de comícios, atos e propostas da campanha.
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
          <span>Ver no Instagram @joaodefurao</span>
          <ExternalLink size={14} className="opacity-80" />
        </a>
      </div>

      {/* ══ GALERIA DE PONTA A PONTA (INFINITE SCROLL COM POSTS REAIS DO DEPUTADO) ══ */}
      <div className="w-full relative py-4">
        {loading && posts.length === 0 ? (
          <div className="flex items-center justify-center py-12 text-slate-400 gap-2 text-sm font-semibold">
            <RefreshCw size={18} className="animate-spin text-[#162F87]" />
            <span>Sincronizando últimas postagens de @joaodefurao...</span>
          </div>
        ) : (
          <div className="instagram-scroll-mask w-full">
            <div className="infinite-instagram-scroll flex gap-4 sm:gap-6 w-max">
              {duplicatedPosts.map((post, idx) => (
                <a
                  key={`${post.id}-${idx}`}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex-shrink-0 w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-md border border-slate-200/80 transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-slate-200"
                >
                  <img
                    src={post.src}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback direto com no-referrer se proxy demorar
                      if (post.rawSrc && e.currentTarget.src !== post.rawSrc) {
                        e.currentTarget.src = post.rawSrc;
                      }
                    }}
                  />

                  {/* Overlay no Hover com Legenda e Link Direto */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <InstagramIcon size={15} color="#FFB700" />
                        <span className="text-xs font-black tracking-wide text-amber-300">@joaodefurao</span>
                      </div>
                      {post.likes != null && (
                        <div className="flex items-center gap-1 text-[11px] font-bold text-white/90">
                          <Heart size={12} className="fill-red-500 text-red-500" />
                          <span>{post.likes}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-medium text-white/95 line-clamp-3 leading-snug">
                      {post.title}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
