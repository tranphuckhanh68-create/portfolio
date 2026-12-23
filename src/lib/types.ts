export type Shot = { src?: string; alt?: string; caption?: string };
export type Block =
  | { type: 'section'; title: string; text?: string }
  | { type: 'image'; src?: string; video?: string; alt?: string; caption?: string }
  | { type: 'pair'; items: Shot[] }
  | { type: 'gallery'; items: Shot[] }
  | { type: 'quote'; text: string; by?: string }
  | { type: 'links'; items: ProjectDoc[] }
  | { type: 'stats'; items: Stat[] };
/** Một con số nổi bật, ví dụ { value: '+8%', label: 'Lượt truy cập' } */
export type Stat = { value: string; label: string; note?: string };
/** Tệp đính kèm dự án: SRS, user story, bảng số liệu… */
export type ProjectDoc = { url: string; filename?: string; title?: string; description?: string };
export type Category = 'mobile' | 'web' | 'icon';
export type Project = {
  title: string; slug: string; summary: string; category: Category; tags?: string[]; year?: string; featured?: boolean;
  /** Ảnh bìa: thẻ dự án (PC, mobile) và đầu trang dự án (PC, mobile) */
  cardCover?: string; cardCoverMobile?: string; cover?: string; coverMobile?: string;
  status?: string; role?: string; period?: string; platform?: string; team?: string; tools?: string;
  demoUrl?: string; stores?: ('apple' | 'ch-play' | 'live')[]; appStoreUrl?: string; chPlayUrl?: string; liveUrl?: string; figmaUrl?: string; figmaTitle?: string;
  githubRepo?: string; githubDescription?: string; githubLanguage?: string;
  documents?: ProjectDoc[];
  results?: { value: string; label: string }[]; body?: Block[];
};
export const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'web', label: 'Web app' }, { key: 'mobile', label: 'Mobile app' }, { key: 'icon', label: 'Icon system' },
];
export const catLabel = (c: Category) => CATEGORIES.find((x) => x.key === c)?.label ?? c;
/** Số dự án mỗi trang ở trang tổng quan; mobile là màn hình rộng tối đa 900px */
export const PAGE_SIZE = { pc: 8, mobile: 4 };

// ---------- Bài viết ----------
export type PostCategory = 'design-system' | 'ux-research' | 'mobile' | 'process';
export type Row = { name: string; code: string; text: string };
export type PostBlock = Block
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; rows: Row[] }
  | { type: 'formula'; rows: Row[] };
export type Post = { title: string; slug: string; summary: string; category: PostCategory; tags?: string[]; minutes: number; cover?: string; publishedAt?: string; body?: PostBlock[] };
export const POST_CATEGORIES: { key: PostCategory; label: string }[] = [
  { key: 'design-system', label: 'Design system' }, { key: 'ux-research', label: 'UX research' }, { key: 'mobile', label: 'Mobile app' }, { key: 'process', label: 'Quy trình' },
];
export const postCatLabel = (c: PostCategory) => POST_CATEGORIES.find((x) => x.key === c)?.label ?? c;
/** Bài đã có nội dung mới có trang riêng; bài còn lại hiện "Sắp đăng" */
export const isPublished = (p: Post) => Boolean(p.body?.length);
