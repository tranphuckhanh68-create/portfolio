import { defineArrayMember, defineField, defineType, type ConditionalPropertyCallback } from 'sanity';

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

// Ô link chỉ hiện khi đã tick cửa hàng tương ứng, và khi đó bắt buộc phải điền
const storeLink = (name: string, title: string, store: string, host: string) => defineField({
  name, title, type: 'url', group: 'links', description: `Dạng https://${host}/...`,
  hidden: ({ document }) => !(document?.stores as string[] | undefined)?.includes(store),
  validation: (r) => r.custom((v, { document }) => !(document?.stores as string[] | undefined)?.includes(store) || Boolean(v) || `Điền ${title} hoặc bỏ tick`),
});
// Ô GitHub chỉ còn hiện ở dự án đã có repo
const noRepo: ConditionalPropertyCallback = ({ document }) => !document?.githubRepo;

/** Ô tiếng Anh đi kèm một ô tiếng Việt; bỏ trống thì trang /en hiện ô tiếng Việt */
const EN_HINT = 'Hiện ở trang /en. Bỏ trống thì trang /en dùng bản tiếng Việt.';

export const project = defineType({
  name: 'project', title: 'Dự án', type: 'document',
  groups: [{ name: 'main', title: 'Thông tin chính', default: true }, { name: 'meta', title: 'Thông tin phụ' }, { name: 'links', title: 'Figma & Cửa hàng app' }, { name: 'body', title: 'Nội dung bài' }],
  fieldsets: [{ name: 'covers', title: 'Ảnh bìa (4 ảnh)', description: 'Mỗi vị trí một ảnh riêng để không bị cắt.', options: { columns: 2 } }],
  fields: [
    defineField({ name: 'title', title: 'Tên dự án', type: 'string', group: 'main', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Đường dẫn', type: 'slug', group: 'main', options: { source: 'title', maxLength: 80 }, description: 'Bấm Generate để tạo từ tên dự án', validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'Tóm tắt một câu', type: 'text', rows: 2, group: 'main', validation: (r) => r.required().max(180) }),
    defineField({ name: 'summaryEn', title: 'Tóm tắt một câu (tiếng Anh)', type: 'text', rows: 2, group: 'main', description: EN_HINT, validation: (r) => r.max(180) }),
    defineField({ name: 'category', title: 'Loại', type: 'string', group: 'main', options: { list: [{ title: 'Web app', value: 'web' }, { title: 'Mobile app', value: 'mobile' }, { title: 'Icon system', value: 'icon' }], layout: 'radio' }, validation: (r) => r.required() }),
    coverField('cardCover', 'Trang chủ · PC', 1308, 1520, 'Thẻ dự án trên máy tính.'),
    coverField('cardCoverMobile', 'Trang chủ · Mobile', 668, 760, 'Thẻ dự án trên điện thoại.'),
    coverField('cover', 'Trang dự án · PC', 2880, 1440, 'Ảnh lớn đầu trang dự án trên máy tính.'),
    coverField('coverMobile', 'Trang dự án · Mobile', 1440, 960, 'Ảnh đầu trang dự án trên điện thoại.'),
    defineField({ name: 'tags', title: 'Nhãn', type: 'array', group: 'main', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'featured', title: 'Nổi bật', type: 'boolean', group: 'main', initialValue: false }),
    defineField({ name: 'order', title: 'Thứ tự hiển thị', type: 'number', group: 'main', description: 'Số nhỏ hiện trước. Bỏ trống thì xếp theo năm.' }),
    defineField({ name: 'year', title: 'Năm', type: 'string', group: 'meta' }),
    defineField({ name: 'status', title: 'Trạng thái', type: 'string', group: 'meta', description: 'Ví dụ: Đã có trên App store' }),
    defineField({ name: 'statusEn', title: 'Trạng thái (tiếng Anh)', type: 'string', group: 'meta', description: EN_HINT }),
    defineField({ name: 'role', title: 'Vai trò', type: 'string', group: 'meta' }),
    defineField({ name: 'roleEn', title: 'Vai trò (tiếng Anh)', type: 'string', group: 'meta', description: EN_HINT }),
    defineField({ name: 'period', title: 'Thời gian', type: 'string', group: 'meta' }),
    defineField({ name: 'platform', title: 'Nền tảng', type: 'string', group: 'meta' }),
    defineField({ name: 'team', title: 'Nhóm', type: 'string', group: 'meta' }),
    defineField({ name: 'teamEn', title: 'Nhóm (tiếng Anh)', type: 'string', group: 'meta', description: EN_HINT }),
    defineField({ name: 'tools', title: 'Công cụ', type: 'string', group: 'meta' }),
    defineField({ name: 'demoUrl', title: 'Link bản chạy thử', type: 'url', group: 'links' }),
    defineField({ name: 'stores', title: 'Nút cửa hàng và Go Live', type: 'array', group: 'links', description: 'Tick nút nào thì đầu trang dự án hiện nút đó. Go Live dẫn tới trang web đang chạy.', of: [defineArrayMember({ type: 'string' })], options: { list: [{ title: 'App Store', value: 'apple' }, { title: 'CH Play', value: 'ch-play' }, { title: 'Go Live', value: 'live' }], layout: 'grid' } }),
    storeLink('appStoreUrl', 'Link App Store', 'apple', 'apps.apple.com'),
    storeLink('chPlayUrl', 'Link CH Play', 'ch-play', 'play.google.com'),
    storeLink('liveUrl', 'Link Go Live', 'live', 'ten-mien.com'),
    defineField({ name: 'figmaUrl', title: 'Link file Figma', type: 'url', group: 'links', description: 'File cần bật chia sẻ "Anyone with the link can view" thì mới nhúng được' }),
    defineField({ name: 'figmaTitle', title: 'Tên file Figma', type: 'string', group: 'links' }),
    defineField({ name: 'githubRepo', title: 'Repo GitHub', type: 'string', group: 'links', hidden: noRepo, description: 'Dạng ten-tai-khoan/ten-repo', validation: (r) => r.regex(/^[\w.-]+\/[\w.-]+$/, { name: 'owner/repo' }) }),
    defineField({ name: 'githubDescription', title: 'Mô tả repo', type: 'text', rows: 2, group: 'links', hidden: noRepo }),
    defineField({ name: 'githubDescriptionEn', title: 'Mô tả repo (tiếng Anh)', type: 'text', rows: 2, group: 'links', hidden: noRepo, description: EN_HINT }),
    defineField({ name: 'githubLanguage', title: 'Ngôn ngữ chính', type: 'string', group: 'links', hidden: noRepo }),
    defineField({ name: 'documents', title: 'Tài liệu liên quan', type: 'array', group: 'links', description: 'SRS, user story, bảng số liệu… Có tệp thì trang dự án mới hiện mục này. Tệp sẽ công khai, ai cũng tải được.',
      of: [defineArrayMember({ type: 'object', name: 'projectDoc', title: 'Tài liệu',
        fields: [
          defineField({ name: 'file', title: 'Tệp', type: 'file', options: { accept: '.pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx' }, validation: (r) => r.required() }),
          defineField({ name: 'title', title: 'Tên hiển thị', type: 'string', description: 'Bỏ trống thì dùng tên tệp' }),
          defineField({ name: 'description', title: 'Mô tả ngắn', type: 'string', validation: (r) => r.max(120) }),
          defineField({ name: 'descriptionEn', title: 'Mô tả ngắn (tiếng Anh)', type: 'string', description: EN_HINT, validation: (r) => r.max(120) }),
        ],
        preview: { select: { title: 'title', file: 'file.asset.originalFilename', subtitle: 'description' }, prepare: ({ title, file, subtitle }) => ({ title: title || file, subtitle }) } })] }),
    defineField({ name: 'body', title: 'Nội dung bài', type: 'array', group: 'body', description: 'Bắt đầu bằng một "Phần mới", rồi thêm ảnh hoặc trích dẫn bên dưới nó',
      of: [defineArrayMember({ type: 'sectionBlock' }), defineArrayMember({ type: 'imageBlock' }), defineArrayMember({ type: 'pairBlock' }), defineArrayMember({ type: 'galleryBlock' }), defineArrayMember({ type: 'quoteBlock' }), defineArrayMember({ type: 'linksBlock' }), defineArrayMember({ type: 'statsBlock' })] }),
    defineField({ name: 'results', title: 'Kết quả (tối đa 3 ô)', type: 'array', group: 'body', validation: (r) => r.max(3),
      of: [defineArrayMember({ type: 'object', name: 'result', fields: [defineField({ name: 'value', title: 'Con số', type: 'string', validation: (r) => r.required() }), defineField({ name: 'label', title: 'Diễn giải', type: 'string', validation: (r) => r.required() }), defineField({ name: 'valueEn', title: 'Con số (tiếng Anh)', type: 'string' }), defineField({ name: 'labelEn', title: 'Diễn giải (tiếng Anh)', type: 'string' })], preview: { select: { title: 'value', subtitle: 'label' } } })] }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', card: 'cardCover', cover: 'cover' },
    prepare: ({ title, subtitle, card, cover }) => ({ title, subtitle, media: card ?? cover }),
  },
});
