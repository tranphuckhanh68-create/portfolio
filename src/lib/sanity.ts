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
const shot = `{ "src": image.asset->url, "alt": alt, caption }`;
const query = `*[_type == "project" && defined(slug.current)] | order(coalesce(order, 999) asc, year desc, _createdAt desc) {
  title, "slug": slug.current, summary, category, tags, year, featured, status,
  ${img('cardCover')}, ${img('cardCoverMobile')}, ${img('cover')}, ${img('coverMobile')},
  role, period, platform, team, tools, demoUrl, stores, appStoreUrl, chPlayUrl, figmaUrl, figmaTitle, githubRepo, githubDescription, githubLanguage,
  results[]{ value, label },
  body[]{
    "type": select(_type == "sectionBlock" => "section", _type == "imageBlock" => "image", _type == "pairBlock" => "pair", _type == "galleryBlock" => "gallery", _type == "quoteBlock" => "quote"),
    title, text, by, caption, alt, "src": image.asset->url, items[]${shot}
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
let cache: Promise<Project[]> | undefined;
let postCache: Promise<Post[]> | undefined;
export function getProjects(): Promise<Project[]> {
  if (!usingSanity) return Promise.resolve(sampleProjects);
  if (import.meta.env.DEV) cache = undefined; // khi chạy dev, luôn lấy dữ liệu mới nhất
  cache ??= client().fetch<Project[]>(query);
  return cache;
}
/** Bài viết từ Sanity; khi Sanity chưa có bài nào thì dùng src/data/posts.ts */
export async function getPosts(lang: Lang = 'vi'): Promise<Post[]> {
  const local = lang === 'en' ? localPostsEn : localPosts;
  if (!usingSanity) return local;
  if (import.meta.env.DEV) postCache = undefined;
  postCache ??= client().fetch<Post[]>(postQuery);
  const posts = await postCache;
  return posts.length ? posts : local;
}
export const sized = (url: string | undefined, w: number) => (url && url.includes('cdn.sanity.io') ? `${url}?w=${w}&auto=format&fit=max` : url);
