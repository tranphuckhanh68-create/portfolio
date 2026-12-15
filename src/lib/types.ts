export type Shot = { src?: string; alt?: string; caption?: string };
export type Block =
  | { type: 'section'; title: string; text?: string }
  | { type: 'image'; src?: string; alt?: string; caption?: string }
  | { type: 'pair'; items: Shot[] }
  | { type: 'gallery'; items: Shot[] }
  | { type: 'quote'; text: string; by?: string };
export type Category = 'mobile' | 'web' | 'icon';
export type Project = {
  title: string; slug: string; summary: string; category: Category; tags?: string[]; year?: string; featured?: boolean;
  cover?: string; status?: string; role?: string; period?: string; platform?: string; team?: string; tools?: string;
  demoUrl?: string; figmaUrl?: string; figmaTitle?: string;
  githubRepo?: string; githubDescription?: string; githubLanguage?: string;
  results?: { value: string; label: string }[]; body?: Block[];
};
export const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'mobile', label: 'Mobile app' }, { key: 'web', label: 'Web app' }, { key: 'icon', label: 'Icon system' },
];
export const catLabel = (c: Category) => CATEGORIES.find((x) => x.key === c)?.label ?? c;
export const PAGE_SIZE = 10;
