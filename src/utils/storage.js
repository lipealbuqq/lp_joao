import { 
  DEFAULT_CAMPAIGN_INFO, 
  DEFAULT_ANALYTICS, 
  DEFAULT_TEMPLATES, 
  DEFAULT_JINGLES, 
  DEFAULT_STICKER_PACK
} from './defaultData';

const KEYS = {
  CAMPAIGN: 'jf_campaign_info_v5',
  ANALYTICS: 'jf_analytics_v3',
  TEMPLATES: 'jf_templates_v4',
  JINGLES: 'jf_jingles_v5',
  STICKER_PACK: 'jf_sticker_pack_v3',
  ADMIN_AUTH: 'jf_admin_auth_v3',
};

function getStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    const parsed = JSON.parse(item);
    if (typeof fallback === 'object' && fallback !== null && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed };
    }
    return parsed;
  } catch (e) {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

export const Storage = {
  getCampaignInfo: () => getStorage(KEYS.CAMPAIGN, DEFAULT_CAMPAIGN_INFO),
  saveCampaignInfo: (data) => setStorage(KEYS.CAMPAIGN, data),

  getAnalytics: () => getStorage(KEYS.ANALYTICS, DEFAULT_ANALYTICS),
  incrementAnalytic: (metricKey, amount = 1) => {
    const current = getStorage(KEYS.ANALYTICS, DEFAULT_ANALYTICS);
    if (typeof current[metricKey] === 'number') {
      current[metricKey] += amount;
      setStorage(KEYS.ANALYTICS, current);
    }
    return current;
  },

  getTemplates: () => getStorage(KEYS.TEMPLATES, DEFAULT_TEMPLATES),
  saveTemplates: (templates) => setStorage(KEYS.TEMPLATES, templates),

  getJingles: () => getStorage(KEYS.JINGLES, DEFAULT_JINGLES),
  saveJingles: (jingles) => setStorage(KEYS.JINGLES, jingles),

  getStickerPack: () => getStorage(KEYS.STICKER_PACK, DEFAULT_STICKER_PACK),
  saveStickerPack: (pack) => setStorage(KEYS.STICKER_PACK, pack),

  isAdminAuthenticated: () => getStorage(KEYS.ADMIN_AUTH, false),
  setAdminAuthenticated: (val) => setStorage(KEYS.ADMIN_AUTH, val),
};
