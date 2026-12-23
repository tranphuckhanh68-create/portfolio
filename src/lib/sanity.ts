// Lấy dự án và bài viết. Có SANITY_PROJECT_ID thì đọc từ Sanity, chưa có thì dùng dữ liệu mẫu.
import { createClient } from '@sanity/client';
import type { Post, Project } from './types';
import { sampleProjects } from '../data/sample';
import { localPosts } from '../data/posts';
import { localPostsEn } from '../data/posts.en';
import type { Lang } from '../i18n';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';
const usingSanity = Boolean(projectId);

const img = (field: string) => `"${field}": ${field}.asset->url`;
// Chữ của dự án: trang tiếng Anh lấy ô ...En, ô đó trống thì dùng ô tiếng Việt
const tr = (...fields: string[]) => fields.map((f) => `"${f}": select($en && length(${f}En) > 0 => ${f}En, ${f})`).join(', ');
const shot = `{ "src": image.asset->url, ${tr('alt', 'caption')} }`;
const query = `*[_type == "project" && defined(slug.current)] | order(coalesce(order, 999) asc, year desc, _createdAt desc) {
  title, "slug": slug.current, category, tags, year, featured, ${tr('summary', 'status', 'role', 'team', 'githubDescription')},
  ${img('cardCover')}, ${img('cardCoverMobile')}, ${img('cover')}, ${img('coverMobile')},
  period, platform, tools, demoUrl, stores, appStoreUrl, chPlayUrl, liveUrl, figmaUrl, figmaTitle, githubRepo, githubLanguage,
  "documents": documents[defined(file.asset)]{ "url": file.asset->url, "filename": file.asset->originalFilename, title, ${tr('description')} },
  results[]{ ${tr('value', 'label')} },
  body[]{
    "type": select(_type == "sectionBlock" => "section", _type == "imageBlock" => "image", _type == "pairBlock" => "pair", _type == "galleryBlock" => "gallery", _type == "quoteBlock" => "quote", _type == "linksBlock" => "links", _type == "statsBlock" => "stats"),
    ${tr('title', 'text', 'by', 'caption', 'alt')}, "src": image.asset->url, "video": video.asset->url,
    "items": select(_type == "linksBlock" => items[]{ url, ${tr('title', 'description')} }, _type == "statsBlock" => items[]{ ${tr('value', 'label', 'note')} }, items[]${shot})
  }
}`;

const postQuery = `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
  title, "slug": slug.current, summary, category, tags, "minutes": coalesce(minutes, 5), publishedAt, ${img('cover')},
  body[]{
    "type": select(_type == "sectionBlock" => "section", _type == "imageBlock" => "image", _type == "pairBlock" => "pair", _type == "galleryBlock" => "gallery", _type == "quoteBlock" => "quote", _type == "textBlock" => "text", _type == "listBlock" => "list", _type == "tableBlock" => "table", _type == "formulaBlock" => "formula"),
    title, text, by, caption, alt, "src": image.asset->url, rows[]{ name, code, text },
    "items": select(_type == "listBlock" => lines, items[]${shot})
  }
}`;

const client = () => createClient({ projectId, dataset, apiVersion: '2024-10-01', useCdn: false });
const cache: Partial<Record<Lang, Promise<Project[]>>> = {};
let postCache: Promise<Post[]> | undefined;
/** Dự án theo ngôn ngữ của trang. Câu chưa có ô tiếng Anh thì t() vẫn dịch tiếp bằng src/i18n/en.ts. */
export function getProjects(lang: Lang = 'vi'): Promise<Project[]> {
  if (!usingSanity) return Promise.resolve(sampleProjects);
  if (import.meta.env.DEV) delete cache[lang]; // khi chạy dev, luôn lấy dữ liệu mới nhất
  return (cache[lang] ??= client().fetch<Project[]>(query, { en: lang === 'en' }));
}
/** Bài viết từ Sanity; khi Sanity chưa có bài nào thì dùng src/data/posts.ts */
export async function getPosts(lang: Lang = 'vi'): Promise<Post[]> {
  const local = lang === 'en' ? localPostsEn : localPosts;
  if (!usingSanity) return local;
  if (import.meta.env.DEV) postCache = undefined;
  postCache ??= client().fetch<Post[]>(postQuery, { en: false });
  const posts = await postCache;
  return posts.length ? posts : local;
}
export const sized = (url: string | undefined, w: number) => (url && url.includes('cdn.sanity.io') ? `${url}?w=${w}&auto=format&fit=max` : url);
/** Nhiều cỡ ảnh để trình duyệt tự chọn cỡ vừa màn hình; chỉ ảnh trên Sanity mới đổi cỡ được */
export const srcset = (url: string | undefined, widths: number[]) => (url?.includes('cdn.sanity.io') ? widths.map((w) => `${sized(url, w)} ${w}w`).join(', ') : undefined);
/** Kích thước gốc, Sanity ghi sẵn trong tên tệp: ...-1308x1520.webp */
export function dims(url: string | undefined) {
  const m = url?.match(/-(\d+)x(\d+)\.\w+$/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : {};
}
