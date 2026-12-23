import { defineArrayMember, defineField, defineType } from 'sanity';

// Ô tiếng Anh chỉ hiện ở dự án (bài viết dùng chung các khối này nhưng chưa có bản tiếng Anh). Bỏ trống thì trang /en dùng bản tiếng Việt.
const en = (name: string, title: string, rows?: number) => defineField({
  name: `${name}En`, title: `${title} (tiếng Anh)`, type: rows ? 'text' : 'string', ...(rows && { rows }),
  hidden: ({ document }) => document?._type !== 'project',
});

// Một ảnh kèm mô tả và chú thích, dùng lại trong các khối bên dưới
const shotFields = [
  defineField({ name: 'image', title: 'Ảnh', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
  defineField({ name: 'alt', title: 'Mô tả ảnh (cho người dùng trình đọc màn hình)', type: 'string' }),
  en('alt', 'Mô tả ảnh'),
  defineField({ name: 'caption', title: 'Chú thích dưới ảnh', type: 'string' }),
  en('caption', 'Chú thích dưới ảnh'),
];
const shot = defineArrayMember({ type: 'object', name: 'shot', title: 'Ảnh', fields: shotFields, preview: { select: { title: 'caption', media: 'image' } } });

export const sectionBlock = defineType({
  name: 'sectionBlock', title: 'Phần mới (tiêu đề + đoạn văn)', type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Tiêu đề phần', type: 'string', description: 'Hiện trong mục lục, ví dụ: Bối cảnh, Vấn đề, Giải pháp', validation: (r) => r.required() }),
    en('title', 'Tiêu đề phần'),
    defineField({ name: 'text', title: 'Nội dung', type: 'text', rows: 6, description: 'Xuống dòng hai lần để tách đoạn' }),
    en('text', 'Nội dung', 6),
  ],
  preview: { select: { title: 'title', subtitle: 'text' } },
});
export const imageBlock = defineType({ name: 'imageBlock', title: 'Một ảnh lớn hoặc video lặp', type: 'object', fields: [...shotFields, defineField({ name: 'video', title: 'Video lặp (không bắt buộc)', type: 'file', options: { accept: 'video/mp4' }, description: 'MP4 16:9, không tiếng, nên dưới 3 MB. Có video thì ảnh ở trên làm ảnh chờ.' })], preview: { select: { title: 'caption', media: 'image' }, prepare: (v) => ({ ...v, title: v.title || 'Ảnh lớn' }) } });
export const pairBlock = defineType({
  name: 'pairBlock', title: 'Hai ảnh cạnh nhau (trước / sau)', type: 'object',
  fields: [defineField({ name: 'items', title: 'Ảnh', type: 'array', of: [shot], validation: (r) => r.length(2) })],
  preview: { prepare: () => ({ title: 'Hai ảnh cạnh nhau' }) },
});
export const galleryBlock = defineType({
  name: 'galleryBlock', title: 'Bộ ảnh màn hình (dọc)', type: 'object',
  fields: [defineField({ name: 'items', title: 'Ảnh', type: 'array', of: [shot], validation: (r) => r.min(2).max(6) })],
  preview: { select: { items: 'items' }, prepare: ({ items }) => ({ title: `Bộ ảnh (${items?.length ?? 0})` }) },
});
export const quoteBlock = defineType({
  name: 'quoteBlock', title: 'Trích dẫn', type: 'object',
  fields: [defineField({ name: 'text', title: 'Câu trích', type: 'text', rows: 3, validation: (r) => r.required() }), en('text', 'Câu trích', 3), defineField({ name: 'by', title: 'Của ai', type: 'string' }), en('by', 'Của ai')],
  preview: { select: { title: 'text', subtitle: 'by' } },
});
export const linksBlock = defineType({
  name: 'linksBlock', title: 'Đường dẫn tài liệu (README, trang web)', type: 'object',
  fields: [defineField({ name: 'items', title: 'Đường dẫn', type: 'array', validation: (r) => r.min(1), of: [defineArrayMember({
    type: 'object', name: 'docLink', title: 'Đường dẫn',
    fields: [
      defineField({ name: 'title', title: 'Tên hiển thị', type: 'string', validation: (r) => r.required() }),
      en('title', 'Tên hiển thị'),
      defineField({ name: 'url', title: 'Link', type: 'url', description: 'Trang phải mở được khi không đăng nhập', validation: (r) => r.required() }),
      defineField({ name: 'description', title: 'Mô tả ngắn', type: 'string', validation: (r) => r.max(120) }),
      en('description', 'Mô tả ngắn'),
    ],
    preview: { select: { title: 'title', subtitle: 'url' } },
  })] })],
  preview: { select: { items: 'items' }, prepare: ({ items }) => ({ title: `Đường dẫn (${items?.length ?? 0})` }) },
});

export const statsBlock = defineType({
  name: 'statsBlock', title: 'Con số nổi bật (chạy từ 0)', type: 'object',
  fields: [defineField({ name: 'items', title: 'Con số', type: 'array', validation: (r) => r.min(2).max(4), of: [defineArrayMember({
    type: 'object', name: 'stat', title: 'Con số',
    fields: [
      defineField({ name: 'value', title: 'Con số', type: 'string', description: 'Ví dụ: 13,7 triệu hoặc +8%', validation: (r) => r.required().max(16) }),
      en('value', 'Con số'),
      defineField({ name: 'label', title: 'Là số gì', type: 'string', validation: (r) => r.required().max(80) }),
      en('label', 'Là số gì'),
      defineField({ name: 'note', title: 'Ghi chú nhỏ', type: 'string', validation: (r) => r.max(120) }),
      en('note', 'Ghi chú nhỏ'),
    ],
    preview: { select: { title: 'value', subtitle: 'label' } },
  })] })],
  preview: { select: { items: 'items' }, prepare: ({ items }) => ({ title: `Con số nổi bật (${items?.length ?? 0})` }) },
});

// ---------- Khối chỉ dùng trong bài viết ----------
export const textBlock = defineType({ name: 'textBlock', title: 'Đoạn văn', type: 'object', fields: [defineField({ name: 'text', title: 'Nội dung', type: 'text', rows: 4, validation: (r) => r.required() })], preview: { select: { title: 'text' } } });
export const listBlock = defineType({
  name: 'listBlock', title: 'Danh sách gạch đầu dòng', type: 'object',
  fields: [defineField({ name: 'lines', title: 'Các dòng', type: 'array', of: [defineArrayMember({ type: 'string' })], validation: (r) => r.min(1) })],
  preview: { select: { lines: 'lines' }, prepare: ({ lines }) => ({ title: `Danh sách (${lines?.length ?? 0} dòng)` }) },
});
const row = defineArrayMember({
  type: 'object', name: 'row', title: 'Dòng',
  fields: [defineField({ name: 'name', title: 'Tên', type: 'string', validation: (r) => r.required() }), defineField({ name: 'code', title: 'Mã hoặc ví dụ', type: 'string' }), defineField({ name: 'text', title: 'Giải thích', type: 'string' })],
  preview: { select: { title: 'name', subtitle: 'code' } },
});
export const tableBlock = defineType({ name: 'tableBlock', title: 'Bảng ba cột (tên, mã, giải thích)', type: 'object', fields: [defineField({ name: 'rows', title: 'Các dòng', type: 'array', of: [row], validation: (r) => r.min(1) })], preview: { prepare: () => ({ title: 'Bảng ba cột' }) } });
export const formulaBlock = defineType({ name: 'formulaBlock', title: 'Công thức (các phần ghép lại)', type: 'object', fields: [defineField({ name: 'rows', title: 'Các phần', type: 'array', of: [row], validation: (r) => r.min(2).max(4) })], preview: { prepare: () => ({ title: 'Công thức' }) } });
