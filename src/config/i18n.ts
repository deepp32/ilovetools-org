import { ToolConfig } from './tools';

export type SupportedLang = 'en' | 'hi' | 'gu';

export const LANG_LABELS: Record<SupportedLang, string> = {
  en: 'English',
  hi: 'हिन्दी',
  gu: 'ગુજરાતી',
};

interface LocalizedCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
}

const HI_OVERRIDES: Record<string, LocalizedCopy> = {
  'compress-image': {
    title: 'Image Compress करें (फ्री)',
    metaTitle: 'Image Compress करें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'बिना क्वालिटी खोए JPG, PNG और WebP फोटो का साइज़ कम करें। 100% फ्री और प्राइवेट, कोई अपलोड नहीं।',
  },
  'compress-image-to-50kb': {
    title: 'Image को 50KB में Compress करें',
    metaTitle: 'फोटो को 50KB से कम करें (फ्री) | iLoveTools',
    metaDescription: 'सरकारी फॉर्म और ऑनलाइन अपलोड के लिए फोटो को ठीक 50KB के अंदर कंप्रेस करें। तुरंत और फ्री।',
  },
  'compress-image-to-100kb': {
    title: 'Image को 100KB में Compress करें',
    metaTitle: 'फोटो को 100KB से कम करें (फ्री) | iLoveTools',
    metaDescription: 'JPG या PNG इमेज का साइज़ 100KB से कम करें। 100% ब्राउज़र में, बिना सर्वर अपलोड के।',
  },
  'pdf-to-excel': {
    title: 'PDF को Excel में बदलें (फ्री)',
    metaTitle: 'PDF को Excel में बदलें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'PDF फाइल से टेबल निकालकर Excel (XLSX/CSV) में बदलें। बिल्कुल आसान, फ्री और सुरक्षित।',
  },
  'merge-pdf': {
    title: 'PDF जोड़ें (Merge PDF फ्री)',
    metaTitle: 'कई PDF फाइलों को एक में जोड़ें (फ्री) | iLoveTools',
    metaDescription: 'एक से ज़्यादा PDF फाइलों को सेकंडों में जोड़कर एक PDF बनाएं। बिना वॉटरमार्क, 100% फ्री।',
  },
  'split-pdf': {
    title: 'PDF अलग करें (Split PDF फ्री)',
    metaTitle: 'PDF के पेज अलग करें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'अपनी PDF फाइल से मनचाहे पेज निकालें या अलग-अलग PDF बनाएं। तेज़ और 100% प्राइवेट।',
  },
  'compress-pdf': {
    title: 'PDF का साइज़ कम करें (फ्री)',
    metaTitle: 'PDF Compress करें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'PDF फाइल का साइज़ कम करें ताकि ईमेल या फॉर्म में आसानी से अपलोड हो सके। 100% फ्री।',
  },
  'compress-pdf-to-200kb': {
    title: 'PDF को 200KB में Compress करें',
    metaTitle: 'PDF को 200KB से कम करें (फ्री) | iLoveTools',
    metaDescription: 'ऑनलाइन पोर्टल के लिए PDF फाइल को ठीक 200KB के अंदर कंप्रेस करें। बिना अपलोड, तुरंत रिजल्ट।',
  },
  'image-to-pdf': {
    title: 'फोटो से PDF बनाएं (फ्री)',
    metaTitle: 'Image को PDF में बदलें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'JPG, PNG फोटो को एक साफ PDF फाइल में बदलें। बिना वॉटरमार्क और 100% फ्री।',
  },
  'word-to-pdf': {
    title: 'Word को PDF में बदलें (फ्री)',
    metaTitle: 'Word (DOCX) को PDF में बदलें फ्री | iLoveTools',
    metaDescription: 'DOCX Word डॉक्यूमेंट को तुरंत PDF में बदलें। सीधे आपके ब्राउज़र में, कोई अपलोड नहीं।',
  },
  'compress-video': {
    title: 'वीडियो का साइज़ कम करें (फ्री)',
    metaTitle: 'Video Compress करें ऑनलाइन फ्री | iLoveTools',
    metaDescription: 'MP4 और WebM वीडियो का साइज़ कम करें। WhatsApp और ईमेल के लिए आसान और फ्री टूल।',
  },
};

const GU_OVERRIDES: Record<string, LocalizedCopy> = {
  'compress-image': {
    title: 'ફોટો / Image Compress કરો (ફ્રી)',
    metaTitle: 'Image Compress કરો ઓનલાઇન ફ્રી | iLoveTools',
    metaDescription: 'ક્વોલિટી ગુમાવ્યા વગર JPG, PNG અને WebP ફોટોની સાઇઝ ઘટાડો. 100% ફ્રી અને પ્રાઇવેટ, કોઈ અપલોડ નહીં.',
  },
  'compress-image-to-50kb': {
    title: 'ફોટો 50KB માં Compress કરો',
    metaTitle: 'ફોટો 50KB થી ઓછો કરો (ફ્રી) | iLoveTools',
    metaDescription: 'સરકારી ફોર્મ અને ઓનલાઇન અપલોડ માટે ફોટોને 50KB ની અંદર કમ્પ્રેસ કરો. તરત અને ફ્રી.',
  },
  'compress-image-to-100kb': {
    title: 'ફોટો 100KB માં Compress કરો',
    metaTitle: 'ફોટો 100KB થી ઓછો કરો (ફ્રી) | iLoveTools',
    metaDescription: 'JPG અથવા PNG ફોટોની સાઇઝ 100KB થી ઓછી કરો. 100% બ્રાઉઝરમાં, કોઈ સર્વર અપલોડ વગર.',
  },
  'pdf-to-excel': {
    title: 'PDF ને Excel માં કન્વર્ટ કરો (ફ્રી)',
    metaTitle: 'PDF ને Excel માં ફ્રીમાં કન્વર્ટ કરો | iLoveTools',
    metaDescription: 'PDF ફાઇલમાંથી ટેબલ કાઢીને Excel (XLSX/CSV) માં બદલો. સરળ, ફ્રી અને સુરક્ષિત.',
  },
  'merge-pdf': {
    title: 'PDF જોડો (Merge PDF ફ્રી)',
    metaTitle: 'ઘણી PDF ફાઇલોને એકમાં જોડો (ફ્રી) | iLoveTools',
    metaDescription: 'એક કરતાં વધુ PDF ફાઇલોને સેકન્ડોમાં જોડીને એક PDF બનાવો. વોટરમાર્ક વગર 100% ફ્રી.',
  },
  'split-pdf': {
    title: 'PDF અલગ કરો (Split PDF ફ્રી)',
    metaTitle: 'PDF ના પેજ અલગ કરો ઓનલાઇન ફ્રી | iLoveTools',
    metaDescription: 'તમારી PDF ફાઇલમાંથી જરૂરી પેજ કાઢો અથવા અલગ PDF બનાવો. ઝડપી અને 100% પ્રાઇવેટ.',
  },
  'compress-pdf': {
    title: 'PDF ની સાઇઝ ઘટાડો (ફ્રી)',
    metaTitle: 'PDF Compress કરો ઓનલાઇન ફ્રી | iLoveTools',
    metaDescription: 'PDF ફાઇલની સાઇઝ ઘટાડો જેથી ઈમેલ કે ફોર્મમાં સરળતાથી અપલોડ થઈ શકે. 100% ફ્રી.',
  },
  'compress-pdf-to-200kb': {
    title: 'PDF 200KB માં Compress કરો',
    metaTitle: 'PDF 200KB થી ઓછી કરો (ફ્રી) | iLoveTools',
    metaDescription: 'ઓનલાઇન પોર્ટલ માટે PDF ફાઇલને 200KB ની અંદર કમ્પ્રેસ કરો. કોઈ અપલોડ વગર તરત રિઝલ્ટ.',
  },
  'image-to-pdf': {
    title: 'ફોટોમાંથી PDF બનાવો (ફ્રી)',
    metaTitle: 'Image ને PDF માં કન્વર્ટ કરો ફ્રી | iLoveTools',
    metaDescription: 'JPG, PNG ફોટોને એક ચોખ્ખી PDF ફાઇલમાં બદલો. વોટરમાર્ક વગર 100% ફ્રી.',
  },
  'word-to-pdf': {
    title: 'Word ને PDF માં કન્વર્ટ કરો (ફ્રી)',
    metaTitle: 'Word (DOCX) ને PDF માં બદલો ફ્રી | iLoveTools',
    metaDescription: 'DOCX Word ડોક્યુમેન્ટને તરત PDF માં બદલો. સીધું તમારા બ્રાઉઝરમાં, કોઈ અપલોડ નહીં.',
  },
  'compress-video': {
    title: 'વિડિયોની સાઇઝ ઘટાડો (ફ્રી)',
    metaTitle: 'Video Compress કરો ઓનલાઇન ફ્રી | iLoveTools',
    metaDescription: 'MP4 અને WebM વિડિયોની સાઇઝ ઘટાડો. WhatsApp અને ઈમેલ માટે સરળ અને ફ્રી ટૂલ.',
  },
};

export function getLocalizedToolMeta(tool: ToolConfig, lang: SupportedLang): LocalizedCopy {
  if (lang === 'hi') {
    if (HI_OVERRIDES[tool.slug]) return HI_OVERRIDES[tool.slug];
    return {
      title: `${tool.title} (फ्री ऑनलाइन)`,
      metaTitle: `${tool.title} ऑनलाइन फ्री | iLoveTools`,
      metaDescription: `${tool.title} — 100% फ्री, तेज़ और प्राइवेट ऑनलाइन टूल। बिना फाइल अपलोड किए सीधे ब्राउज़र में उपयोग करें।`,
    };
  }
  if (lang === 'gu') {
    if (GU_OVERRIDES[tool.slug]) return GU_OVERRIDES[tool.slug];
    return {
      title: `${tool.title} (ફ્રી ઓનલાઇન)`,
      metaTitle: `${tool.title} ઓનલાઇન ફ્રી | iLoveTools`,
      metaDescription: `${tool.title} — 100% ફ્રી, ઝડપી અને પ્રાઇવેટ ઓનલાઇન ટૂલ. ફાઇલ અપલોડ કર્યા વગર સીધું બ્રાઉઝરમાં વાપરો.`,
    };
  }
  return {
    title: tool.title,
    metaTitle: tool.metaTitle,
    metaDescription: tool.metaDescription,
  };
}
