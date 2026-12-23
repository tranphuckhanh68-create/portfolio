import type { ProjectDoc } from './types';

/** Tách tên hiển thị và đuôi tệp: "BA_Gate.xlsx" → { name: "BA_Gate", ext: "xlsx" } */
export function fileParts(d: ProjectDoc) {
  const file = d.filename ?? d.url;
  const ext = /\.([a-z0-9]+)$/i.exec(file)?.[1].toLowerCase() ?? '';
  return { ext, name: d.title || file.replace(/^.*\//, '').replace(/\.[a-z0-9]+$/i, '') };
}
/** PDF mở ngay trên trình duyệt; tệp khác tải về với đúng tên gốc thay vì mã của Sanity */
export function docUrl(d: ProjectDoc) {
  if (!d.url.includes('cdn.sanity.io') || fileParts(d).ext === 'pdf' || !d.filename) return d.url;
  return `${d.url}?dl=${encodeURIComponent(d.filename)}`;
}
