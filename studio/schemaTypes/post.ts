import { defineArrayMember, defineField, defineType } from 'sanity';

export const post = defineType({
  name: 'post', title: 'Bài viết', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tiêu đề', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Đường dẫn', type: 'slug', options: { source: 'title', maxLength: 80 }, description: 'Bấm Generate để tạo từ tiêu đề', validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'Tóm tắt một câu', type: 'text', rows: 2, validation: (r) => r.required().max(180) }),
    defineField({ name: 'category', title: 'Chủ đề', type: 'string', options: { list: [{ title: 'Design system', value: 'design-system' }, { title: 'UX research', value: 'ux-research' }, { title: 'Mobile app', value: 'mobile' }, { title: 'Quy trình', value: 'process' }], layout: 'radio' }, validation: (r) => r.required() }),
    defineField({ name: 'tags', title: 'Nhãn thêm', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'cover', title: 'Ảnh cover', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'minutes', title: 'Số phút đọc', type: 'number', initialValue: 5, validation: (r) => r.min(1).max(60) }),
    defineField({ name: 'publishedAt', title: 'Ngày đăng', type: 'date', description: 'Bài mới nhất hiện lớn ở đầu trang Blogs' }),
    defineField({ name: 'body', title: 'Nội dung bài', type: 'array', description: 'Bỏ trống thì bài hiện nhãn "Sắp đăng". Bắt đầu bằng một "Phần mới".',
      of: ['sectionBlock', 'textBlock', 'listBlock', 'quoteBlock', 'tableBlock', 'formulaBlock', 'imageBlock', 'pairBlock', 'galleryBlock'].map((type) => defineArrayMember({ type })) }),
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'cover' } },
});
