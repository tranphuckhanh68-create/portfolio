// Lấy danh sách dự án. Có SANITY_PROJECT_ID thì đọc từ Sanity, chưa có thì dùng dữ liệu mẫu.
import { createClient } from '@sanity/client';
import type { Project } from './types';
import { sampleProjects } from '../data/sample';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';
export const usingSanity = Boolean(projectId);

const img = (field: string) => `"${field}": ${field}.asset->url`;
const shot = `{ "src": image.asset->url, "alt": alt, caption }`;
const query = `*[_type == "project" && defined(slug.current)] | order(coalesce(order, 999) asc, year desc, _createdAt desc) {
  title, "slug": slug.current, summary, category, tags, year, featured, ${img('cover')}, status,
  role, period, platform, team, tools, demoUrl, figmaUrl, figmaTitle, githubRepo, githubDescription, githubLanguage,
  results[]{ value, label },
  body[]{
    "type": select(_type == "sectionBlock" => "section", _type == "imageBlock" => "image", _type == "pairBlock" => "pair", _type == "galleryBlock" => "gallery", _type == "quoteBlock" => "quote"),
    title, text, by, caption, alt, "src": image.asset->url, items[]${shot}
  }
}`;

let cache: Promise<Project[]> | undefined;
export function getProjects(): Promise<Project[]> {
  if (!usingSanity) return Promise.resolve(sampleProjects);
  if (import.meta.env.DEV) cache = undefined; // khi chạy dev, luôn lấy dữ liệu mới nhất
  cache ??= createClient({ projectId, dataset, apiVersion: '2024-10-01', useCdn: false }).fetch<Project[]>(query);
  return cache;
}
export const sized = (url: string | undefined, w: number) => (url && url.includes('cdn.sanity.io') ? `${url}?w=${w}&auto=format&fit=max` : url);
