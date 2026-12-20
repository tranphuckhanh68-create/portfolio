// Thông tin liên hệ và đường dẫn dùng chung cho cả trang
export const EMAIL = 'tranphuckhanh68@gmail.com';
export const CV = { vn: '/cv/tran-phuc-khanh-cv-vn.pdf', en: '/cv/tran-phuc-khanh-cv-en.pdf' };
export const NAV = [
  { href: '/', label: 'Trang chủ', key: 'home' },
  { href: '/du-an', label: 'Dự án', key: 'projects' },
  { href: '/tieu-su', label: 'Tiểu sử', key: 'about' },
  { href: '/blogs', label: 'Blogs', key: 'blogs' },
  { href: '/lien-he', label: 'Liên hệ', key: 'contact' },
] as const;
export type NavKey = (typeof NAV)[number]['key'];
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/rintran/',
  behance: 'https://www.behance.net/axe2698',
  facebook: 'https://www.facebook.com/rinne20/',
  upwork: 'https://www.upwork.com/freelancers/~0191e29c18a5a4754b',
  telegram: 'https://t.me/axestudio2698',
};
export const CHANNELS = [
  { icon: 'mail', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: 'phone', label: 'Điện thoại / Zalo', value: '(+84) 867 689 482', href: 'tel:+84867689482' },
  { icon: 'send', label: 'Telegram', value: '@axestudio2698', href: LINKS.telegram },
  { icon: 'discord', label: 'Discord', value: 'kaitran68' }, // Discord không có link theo tên, bấm để sao chép
] as const;
/** Dự án hiện ở trang chủ, đúng theo thứ tự này (slug trong Sanity). Trang /du-an vẫn hiện đủ. */
export const HOME_PROJECTS = ['alarm-clock-wake-up-remind', 'ai-hair-ai-hairstyle-try-on', 'ai-chat-chat-with-character', 'prime-fit'];
