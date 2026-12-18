import { defineArrayMember, defineField, defineType } from 'sanity';

/** Ô ảnh bìa: nhắc khi ảnh sai tỉ lệ hoặc quá nhỏ (kích thước nằm sẵn trong mã ảnh của Sanity) */
const coverField = (name: string, title: string, w: number, h: number, where: string) =>
  defineField({
    name, title, type: 'image', group: 'main', fieldset: 'covers', description: `${where} Xuất ảnh ${w} × ${h}px.`,
    validation: (r) => r.custom((value) => {
      const ref = (value as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
      if (!ref) return 'Chưa có ảnh, web sẽ tạm dùng ảnh ở ô khác và có thể bị cắt.';
      const size = /-(\d+)x(\d+)-/.exec(ref);
      if (!size) return true;
      const [iw, ih] = [Number(size[1]), Number(size[2])];
      if (Math.abs(iw / ih / (w / h) - 1) > 0.03) return `Ảnh đang là ${iw} × ${ih}px, sai tỉ lệ nên sẽ bị cắt. Nên dùng ${w} × ${h}px.`;
      if (iw < w / 2) return `Ảnh đang là ${iw} × ${ih}px, hơi nhỏ nên sẽ bị mờ. Nên dùng ${w} × ${h}px.`;
      return true;
    }).warning(),
  });

export const project = defineType({
  name: 'project', title: 'Dự án', type: 'document',
  groups: [{ name: 'main', title: 'Thông tin chính', default: true }, { name: 'meta', title: 'Thông tin phụ' }, { name: 'links', title: 'Link' }, { name: 'body', title: 'Nội dung bài' }],
  fieldsets: [{ name: 'covers', title: 'Ảnh bìa (4 ảnh)', description: 'Mỗi vị trí một ảnh riêng để không bị cắt.', options: { columns: 2 } }],
  fields: [
    defineField({ name: 'title', title: 'Tên dự án', type: 'string', group: 'main', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Đường dẫn', type: 'slug', group: 'main', options: { source: 'title', maxLength: 80 }, description: 'Bấm Generate để tạo từ tên dự án', validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'Tóm tắt một câu', type: 'text', rows: 2, group: 'main', validation: (r) => r.required().max(180) }),
    defineField({ name: 'category', title: 'Loại', type: 'string', group: 'main', options: { list: [{ title: 'Mobile app', value: 'mobile' }, { title: 'Web app', value: 'web' }, { title: 'Icon system', value: 'icon' }], layout: 'radio' }, validation: (r) => r.required() }),
    coverField('cardCover', 'Trang chủ · PC', 1308, 1520, 'Thẻ dự án trên máy tính.'),
    coverField('cardCoverMobile', 'Trang chủ · Mobile', 668, 760, 'Thẻ dự án trên điện thoại.'),
    coverField('cover', 'Trang dự án · PC', 2880, 1440, 'Ảnh lớn đầu trang dự án trên máy tính.'),
    coverField('coverMobile', 'Trang dự án · Mobile', 1440, 960, 'Ảnh đầu trang dự án trên điện thoại.'),
    defineField({ name: 'tags', title: 'Nhãn', type: 'array', group: 'main', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'featured', title: 'Nổi bật', type: 'boolean', group: 'main', initialValue: false }),
    defineField({ name: 'order', title: 'Thứ tự hiển thị', type: 'number', group: 'main', description: 'Số nhỏ hiện trước. Bỏ trống thì xếp theo năm.' }),
    defineField({ name: 'year', title: 'Năm', type: 'string', group: 'meta' }),
    defineField({ name: 'status', title: 'Trạng thái', type: 'string', group: 'meta', description: 'Ví dụ: Đã có trên App store' }),
    defineField({ name: 'role', title: 'Vai trò', type: 'string', group: 'meta' }),
    defineField({ name: 'period', title: 'Thời gian', type: 'string', group: 'meta' }),
    defineField({ name: 'platform', title: 'Nền tảng', type: 'string', group: 'meta' }),
    defineField({ name: 'team', title: 'Nhóm', type: 'string', group: 'meta' }),
    defineField({ name: 'tools', title: 'Công cụ', type: 'string', group: 'meta' }),
    defineField({ name: 'demoUrl', title: 'Link bản chạy thử', type: 'url', group: 'links' }),
    defineField({ name: 'appStoreUrl', title: 'Link App Store', type: 'url', group: 'links', description: 'Có link thì trang dự án hiện nút App Store' }),
    defineField({ name: 'chPlayUrl', title: 'Link CH Play', type: 'url', group: 'links', description: 'Có link thì trang dự án hiện nút CH Play' }),
    defineField({ name: 'figmaUrl', title: 'Link file Figma', type: 'url', group: 'links', description: 'File cần bật chia sẻ "Anyone with the link can view" thì mới nhúng được' }),
    defineField({ name: 'figmaTitle', title: 'Tên file Figma', type: 'string', group: 'links' }),
    defineField({ name: 'githubRepo', title: 'Repo GitHub', type: 'string', group: 'links', description: 'Dạng ten-tai-khoan/ten-repo', validation: (r) => r.regex(/^[\w.-]+\/[\w.-]+$/, { name: 'owner/repo' }) }),
    defineField({ name: 'githubDescription', title: 'Mô tả repo', type: 'text', rows: 2, group: 'links' }),
    defineField({ name: 'githubLanguage', title: 'Ngôn ngữ chính', type: 'string', group: 'links' }),
    defineField({ name: 'body', title: 'Nội dung bài', type: 'array', group: 'body', description: 'Bắt đầu bằng một "Phần mới", rồi thêm ảnh hoặc trích dẫn bên dưới nó',
      of: [defineArrayMember({ type: 'sectionBlock' }), defineArrayMember({ type: 'imageBlock' }), defineArrayMember({ type: 'pairBlock' }), defineArrayMember({ type: 'galleryBlock' }), defineArrayMember({ type: 'quoteBlock' })] }),
    defineField({ name: 'results', title: 'Kết quả (tối đa 3 ô)', type: 'array', group: 'body', validation: (r) => r.max(3),
      of: [defineArrayMember({ type: 'object', name: 'result', fields: [defineField({ name: 'value', title: 'Con số', type: 'string', validation: (r) => r.required() }), defineField({ name: 'label', title: 'Diễn giải', type: 'string', validation: (r) => r.required() })], preview: { select: { title: 'value', subtitle: 'label' } } })] }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', card: 'cardCover', cover: 'cover' },
    prepare: ({ title, subtitle, card, cover }) => ({ title, subtitle, media: card ?? cover }),
  },
});
