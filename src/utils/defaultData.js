export const DEFAULT_CAMPAIGN_INFO = {
  candidateName: "João de Furão",
  roleTitle: "DEPUTADO ESTADUAL",
  number: "70456",
  slogan: "Trabalho, Força e Futuro",
  city: "Bahia",
  party: "União Brasil",
  logoUrl: "/assets/MARCA.png",
  heroDesktopUrl: "/hero_desktop.png",
  heroMobileUrl: "/hero_mobile.png",
  primaryColor: "#0066CC",
  secondaryColor: "#FFB700",
  accentColor: "#E65100",
  darkColor: "#162F87",
  bgColor: "#FFFFFF",
  legalText: "CNPJ 68.283.139/0001-23 — ELEIÇÃO 2026 JOÃO DE FURÃO DEPUTADO ESTADUAL",
  socials: {
    instagram: "https://instagram.com/joaodefuraooficial",
    tiktok: "https://tiktok.com/@joaodefurao",
    facebook: "https://facebook.com/joaodefuraooficial",
    youtube: "https://youtube.com/@joaodefurao",
    whatsapp: "https://wa.me/5575999999999?text=Quero%20fazer%20parte%20da%20campanha%20de%20Jo%C3%A3o%20de%20Fur%C3%A3o%2070456!"
  }
};

export const DEFAULT_ANALYTICS = {
  pageViews: 14280,
  photosCreated: 4892,
  stickerDownloads: 3120,
  jinglePlays: 5640,
  jingleDownloads: 1980,
  whatsappClicks: 1240,
  sharesCount: 2310,
  topTemplate: "Card Quadrado (1:1)",
  topJingle: "Jingle Oficial 70456 — A Bahia Tá Com João"
};

export const DEFAULT_TEMPLATES = [
  {
    id: "template-avatar-70456",
    name: "Avatar (1:1)",
    category: "Avatar",
    aspectRatio: "1:1",
    width: 1080,
    height: 1080,
    frameUrl: "/base_avatar.png",
    isDefault: true
  },
  {
    id: "template-feed-70456",
    name: "Feed (4:5)",
    category: "Feed",
    aspectRatio: "4:5",
    width: 1080,
    height: 1350,
    frameUrl: "/base_feed.png",
    isDefault: false
  },
  {
    id: "template-story-70456",
    name: "Story (9:16)",
    category: "Story",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    frameUrl: "/base_story.png",
    isDefault: false
  }
];

export const DEFAULT_JINGLES = [
  {
    id: "jingle-70456-1",
    title: "Jingle Oficial 70456 — A Bahia Tá Com João",
    duration: "02:30",
    audioToneFrequency: 440,
    bpm: 135,
    description: "Versão oficial de passeata e paredão."
  },
  {
    id: "jingle-70456-2",
    title: "Refrão Chiclete — É 70456 no Coração",
    duration: "00:45",
    audioToneFrequency: 523,
    bpm: 140,
    description: "Versão curta para WhatsApp e Status."
  },
  {
    id: "jingle-70456-3",
    title: "Caravana do 70456 — Piseiro Remix",
    duration: "01:50",
    audioToneFrequency: 659,
    bpm: 145,
    description: "Hit acelerado das carreatas e comícios."
  }
];

export const DEFAULT_STICKER_PACK = {
  title: "Pack de Figurinhas Oficiais 70456",
  description: "Baixe o pacote completo com todas as figurinhas oficiais do 70456 para usar no WhatsApp e redes sociais!",
  imageUrl: "/assets/PACK.png",
  fileName: "pack-figurinhas-joao-de-furao-70456.zip"
};

export const DEFAULT_MATERIALS = [
  {
    id: "mat-1",
    title: "Adesivo de Carro Perfurado",
    category: "Veículos",
    size: "100x40cm",
    format: "PDF",
    downloadUrl: "#"
  },
  {
    id: "mat-2",
    title: "Praguinha Oficial 70456",
    category: "Impressos",
    size: "7x7cm",
    format: "PDF",
    downloadUrl: "#"
  },
  {
    id: "mat-3",
    title: "Banner de Comitê e Reuniões",
    category: "Lonas",
    size: "200x100cm",
    format: "PDF",
    downloadUrl: "#"
  }
];
