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
  driveUrl: "https://drive.google.com/drive/u/0/mobile/folders/1cHMlemCDQNAWHKkYcEnUhyDIzfh-1CZg?usp=sharing&sort=13&direction=a",
  legalText: "68.344.871/0001-66 ELEICAO 2026 JOAO PEDRO LABRIOLA CARDOZO DEPUTADO ESTADUAL",
  socials: {
    instagram: "https://www.instagram.com/joaodefurao/",
    tiktok: "https://tiktok.com/@joaodefurao",
    facebook: "https://facebook.com/joaodefuraooficial",
    youtube: "https://youtube.com/@joaodefurao",
    whatsapp: "https://chat.whatsapp.com/H7QAieH0rj57qEZCUU5EQG?s=sh&p=i&mlu=4"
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
    id: "template-avatar-bora",
    name: "Bora com João — Avatar (1:1)",
    category: "Avatar",
    aspectRatio: "1:1",
    width: 1080,
    height: 1080,
    frameUrl: "/molduras/bora_avatar.png",
    isDefault: true
  },
  {
    id: "template-avatar-fechado",
    name: "Fechado com João — Avatar (1:1)",
    category: "Avatar",
    aspectRatio: "1:1",
    width: 1080,
    height: 1080,
    frameUrl: "/molduras/fechado_avatar.png",
    isDefault: false
  },
  {
    id: "template-feed-bora",
    name: "Bora com João — Feed (4:5)",
    category: "Feed",
    aspectRatio: "4:5",
    width: 1080,
    height: 1350,
    frameUrl: "/molduras/bora_feed.png",
    isDefault: false
  },
  {
    id: "template-feed-fechado",
    name: "Fechado com João — Feed (4:5)",
    category: "Feed",
    aspectRatio: "4:5",
    width: 1080,
    height: 1350,
    frameUrl: "/molduras/fechado_feed.png",
    isDefault: false
  },
  {
    id: "template-story-bora",
    name: "Bora com João — Story (9:16)",
    category: "Story",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    frameUrl: "/molduras/bora_story.png",
    isDefault: false
  },
  {
    id: "template-story-fechado",
    name: "Fechado com João — Story (9:16)",
    category: "Story",
    aspectRatio: "9:16",
    width: 1080,
    height: 1920,
    frameUrl: "/molduras/fechado_story.png",
    isDefault: false
  }
];

export const DEFAULT_JINGLES = [
  {
    id: "jingle-joao-de-furao-70456",
    title: "JOAO DE FURAO 70456",
    duration: "01:54",
    fileUrl: "/jingles/joao-de-furao-70456.mp3",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/3DyjIc076dzOstjgSAGESi?utm_source=generator&si=4808e29ec7294c07",
    spotifyTrackUrl: "https://open.spotify.com/track/3DyjIc076dzOstjgSAGESi",
    description: "Jingle Oficial da Campanha 70456"
  },
  {
    id: "jingle-pamda-okok",
    title: "Pamda okok",
    duration: "01:41",
    fileUrl: "/jingles/pamda-okok.mp3",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/5N7L6cEDIkPt8GM2hHlhQr?utm_source=generator&si=780aa4ea244f4801",
    spotifyTrackUrl: "https://open.spotify.com/track/5N7L6cEDIkPt8GM2hHlhQr",
    description: "Faixa Oficial dos Paredões e Passeatas"
  }
];

export const DEFAULT_STICKER_PACK = {
  title: "Pack de Figurinhas Oficiais 70456",
  description: "Baixe o pacote completo com todas as figurinhas oficiais do 70456 para usar no WhatsApp e redes sociais!",
  imageUrl: "/assets/PACK.png",
  downloadUrl: "https://drive.google.com/drive/folders/1u3orf9LESI8p_CheLTcQetmiSUIg2E-e?usp=sharing",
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
