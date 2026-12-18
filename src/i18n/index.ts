// Hai ngôn ngữ: tiếng Việt ở "/", tiếng Anh ở "/en/".
// Viết câu tiếng Việt ngay trong trang bằng t('...'), rồi thêm bản dịch vào en.ts. Câu chưa dịch sẽ hiện tiếng Việt.
import { en } from './en';

export type Lang = 'vi' | 'en';
export const langOf = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'vi');

/** Đường dẫn của cùng một trang ở ngôn ngữ khác. Liên kết ra ngoài giữ nguyên. */
export function pathIn(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path;
  const bare = path.replace(/^\/en(?=\/|$)/, '') || '/';
  return lang === 'en' ? `/en${bare}` : bare;
}

function translate<T>(value: T): T {
  if (typeof value === 'string') return (en[value] ?? value) as T;
  if (Array.isArray(value)) return value.map(translate) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, translate(v)])) as T;
  return value;
}

/** t: dịch chuỗi, mảng hoặc đối tượng; {ten} trong chuỗi được thay bằng giá trị. l: thêm /en vào liên kết khi cần. */
export function useI18n(url: URL) {
  const lang = langOf(url.pathname);
  function t<T>(value: T, vars: Record<string, string | number> = {}): T {
    const out = lang === 'en' ? translate(value) : value;
    if (typeof out !== 'string') return out;
    return Object.entries(vars).reduce<string>((s, [k, v]) => s.replace(`{${k}}`, String(v)), out) as T;
  }
  return { lang, t, l: (path: string) => pathIn(path, lang) };
}

/** Dùng trong getStaticPaths: tạo mỗi trang ở cả hai ngôn ngữ */
export function inBothLangs<P extends object = {}>(paths: { params: P }[] = [{ params: {} as P }]) {
  return [undefined, 'en'].flatMap((lang) => paths.map((p) => ({ params: { ...p.params, lang } })));
}
