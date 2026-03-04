export interface CardFormat {
    id: string;
    label: string;
    width: number;
    height: number;
    aspect: string;
}

export const CARD_FORMATS: CardFormat[] = [
    { id: 'instagram-story', label: 'Instagram Story', width: 1080, height: 1920, aspect: '9:16' },
    { id: 'square', label: 'Square Post', width: 1080, height: 1080, aspect: '1:1' },
    { id: 'twitter-banner', label: 'Twitter / X Banner', width: 1200, height: 675, aspect: '16:9' },
    { id: 'whatsapp-sticker', label: 'WhatsApp Sticker', width: 512, height: 512, aspect: '1:1' },
    { id: 'a5-postcard', label: 'A5 Postcard', width: 1748, height: 2480, aspect: 'A5' },
];

export interface CardTheme {
    id: string;
    label: string;
    bgClass: string;
    textClass: string;
}

export const CARD_THEMES: CardTheme[] = [
    { id: 'classic-dark', label: 'Classic Dark', bgClass: 'bg-surface', textClass: 'text-white' },
    { id: 'gradient-glow', label: 'Gradient Glow', bgClass: 'bg-gradient-to-br from-accent/20 to-surface', textClass: 'text-white' },
    { id: 'minimal-light', label: 'Minimal Light', bgClass: 'bg-white', textClass: 'text-black' },
];
