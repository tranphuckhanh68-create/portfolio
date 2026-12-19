/** Nhãn cạnh con chuột dài tối đa bấy nhiêu ký tự, cả khi tự suy ra (src/scripts/cursor.ts) */
export const CURSOR_MAX = 28;

/** Ghép tên vào nhãn. Quá dài thì bỏ phần sau dấu ":" hoặc gạch nối trong tên, vẫn dài thì cắt và thêm "…" */
export function fitLabel(make: (name: string) => string, name: string): string {
  const full = make(name);
  if (full.length <= CURSOR_MAX) return full;
  const short = name.split(/\s*[:·|]\s*|\s+[-–—]\s+/)[0];
  if (make(short).length <= CURSOR_MAX) return make(short);
  const room = Math.max(1, CURSOR_MAX - make('').length - 1);
  const cut = short.slice(0, room + 1);
  const words = cut.lastIndexOf(' '); // cắt ở giữa hai chữ, không cắt ngang một chữ
  return make(`${(words > 0 ? cut.slice(0, words) : short.slice(0, room)).trimEnd()}…`);
}
