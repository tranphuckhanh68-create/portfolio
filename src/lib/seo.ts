// Dữ liệu cho thẻ head: địa chỉ tuyệt đối, ảnh chia sẻ và JSON-LD (schema.org).
import { LINKS } from '../data/site';
import type { Post, Project } from './types';
import type { Lang } from '../i18n';

type Ld = Record<string, unknown>;
type Translate = (s: string, vars?: Record<string, string | number>) => string;
export const NAME = 'Trần Phúc Khánh';
export const OG_DEFAULT = '/og-default.png';
export const OG_SIZE = { width: 1200, height: 630 };

/** Địa chỉ tuyệt đối, có dấu / ở cuối như trong sitemap (trừ đường dẫn tới tệp) */
export function absolute(path: string, site: URL): string {
  const url = new URL(path, site);
  if (!/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

/** Ảnh chia sẻ 1200x630. Tranh bài viết mẫu có nền trong suốt nên dùng bản đặt sẵn trên nền màu trong public/og. */
export function shareImage(src?: string): string {
  if (!src) return OG_DEFAULT;
  if (src.includes('cdn.sanity.io')) return `${src}?w=${OG_SIZE.width}&h=${OG_SIZE.height}&fit=crop&fm=jpg&q=80`;
  return src.replace(/^\/img\/(art-\d+)\.webp$/, '/og/$1.png');
}

// Tóm tắt tiếng Anh cho thẻ mô tả của dự án. Dự án chưa có ở đây thì dùng câu mẫu bên dưới.
const PROJECT_EN: Record<string, string> = {
  'alarm-clock-wake-up-remind': 'An iOS alarm app that makes you finish a small task to stop the alarm, so you wake up fully instead of hitting snooze.',
  'ai-hair-ai-hairstyle-try-on': 'An Android app for trying hairstyles on your own selfie: face scan, style and color suggestions that suit you, plus AI photo and video tools.',
  'ai-chat-chat-with-character': 'An Android app for texting, voice messaging and video calling AI characters, with pinned memories, custom characters and a Premium plan.',
  'muslim-holy-quran': 'An Android app for Muslims: location-based prayer times, Quran reading and audio, Qibla compass, tasbih counter, duas and an AI assistant for questions of faith.',
};
/** raw: dự án chưa dịch. Tóm tắt chưa có bản tiếng Anh thì trang /en dùng mô tả riêng, không lặp lại câu tiếng Việt. */
export function projectDescription(p: Project, raw: Project, lang: Lang): string {
  if (lang === 'vi') return p.summary || `${p.title}: dự án thiết kế sản phẩm của ${NAME}.`;
  if (p.summary && p.summary !== raw.summary) return p.summary;
  return PROJECT_EN[p.slug] ?? `${p.title}: a product design case study by Tran Phuc Khanh.`;
}

const person = (site: URL): Ld => ({
  '@type': 'Person', '@id': `${site.origin}/#person`, name: NAME, jobTitle: 'Product Designer',
  url: absolute('/', site), image: absolute('/img/portrait.webp', site), sameAs: Object.values(LINKS),
});

export const homeLd = (site: URL, url: string, lang: Lang, description: string): Ld[] => [
  { '@type': 'WebSite', '@id': `${site.origin}/#website`, name: NAME, url, description, inLanguage: lang, publisher: { '@id': `${site.origin}/#person` } },
  person(site),
];

export const projectLd = (p: Project, site: URL, url: string, lang: Lang, description: string, image: string, t: Translate, l: (path: string) => string): Ld[] => [
  { '@type': 'CreativeWork', name: p.title, description, image, url, inLanguage: lang, author: person(site), ...(p.tags?.length && { keywords: p.tags.join(', ') }) },
  {
    '@type': 'BreadcrumbList',
    itemListElement: [[t('Trang chủ'), absolute(l('/'), site)], [t('Dự án'), absolute(l('/du-an'), site)], [p.title, url]]
      .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  },
];

export const postLd = (p: Post, site: URL, url: string, lang: Lang, description: string, image: string): Ld[] => [
  { '@type': 'BlogPosting', headline: p.title, description, image, url, mainEntityOfPage: url, inLanguage: lang, author: person(site), ...(p.publishedAt && { datePublished: p.publishedAt }) },
];

/** Chuỗi JSON an toàn để đặt trong thẻ script */
export const ldJson = (graph: Ld[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
