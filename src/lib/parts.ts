import type { PostBlock } from './types';

export type Part = { title: string; text?: string; blocks: PostBlock[] };

/** Gom nội dung thành từng phần: mỗi khối "section" mở một phần, các khối sau đó thuộc về nó */
export function groupParts(body: PostBlock[] = [], firstTitle: string): Part[] {
  const parts: Part[] = [];
  for (const b of body) {
    if (b.type === 'section') {
      parts.push({ title: b.title, text: b.text, blocks: [] });
      continue;
    }
    if (!parts.length) parts.push({ title: firstTitle, blocks: [] });
    parts[parts.length - 1].blocks.push(b);
  }
  return parts;
}

/** 0 → "01" */
export const num = (i: number) => String(i + 1).padStart(2, '0');
