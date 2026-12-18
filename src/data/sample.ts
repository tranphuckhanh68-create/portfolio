// Dữ liệu mẫu: dùng khi chưa khai báo SANITY_PROJECT_ID. Khi đã nối Sanity, file này không còn được dùng.
import type { Project } from '../lib/types';

const body: Project['body'] = [
  { type: 'section', title: 'Bối cảnh', text: 'Alamr Awake là ứng dụng ví điện tử hướng tới người dùng trên 55 tuổi. Phần lớn họ dùng điện thoại để gọi điện và nhắn tin, ít khi tự thực hiện giao dịch tài chính.\n\nMình tham gia từ giai đoạn nghiên cứu, chịu trách nhiệm toàn bộ trải nghiệm chuyển tiền và hệ thống component.' },
  { type: 'section', title: 'Vấn đề', text: 'Luồng chuyển tiền cũ có 7 bước, nhiều thuật ngữ ngân hàng và nút bấm nhỏ. 62% người dùng thử bỏ cuộc trước khi đến bước xác nhận.' },
  { type: 'quote', text: 'Tôi sợ bấm nhầm là mất tiền, nên toàn nhờ con làm giúp.', by: 'Cô Hoa, 61 tuổi, người tham gia phỏng vấn' },
  { type: 'section', title: 'Giải pháp', text: 'Gom 7 bước còn 3: chọn người nhận, nhập số tiền, xác nhận. Mỗi màn chỉ có một việc cần làm, chữ lớn và nút bấm cao tối thiểu 56px.' },
  { type: 'pair', items: [{ caption: 'Trước: 7 bước, nhiều trường nhập' }, { caption: 'Sau: 3 bước, mỗi màn một việc' }] },
  { type: 'section', title: 'Màn hình chính', text: '' },
  { type: 'image', caption: '' },
  { type: 'gallery', items: [{ caption: 'Chọn người nhận' }, { caption: 'Nhập số tiền' }, { caption: 'Xác nhận' }] },
];

const names: [string, Project['category'], string[]][] = [
  ['Alamr Awake', 'mobile', ['Fintech', 'iOS']], ['Ví Mây', 'mobile', ['Fintech']], ['Lumo CRM', 'web', ['B2B', 'Dashboard']],
  ['Saho Timesheet', 'web', ['Nội bộ']], ['Plan A Booking', 'web', ['Đặt lịch']], ['Dynu Print Studio', 'web', ['In ấn']],
  ['Moebit Icons', 'icon', ['Bộ icon']], ['Lutech HR', 'web', ['Nhân sự']], ['Nhà Xanh Store', 'mobile', ['Thương mại']],
  ['Lumo Design System', 'web', ['Design system']], ['Awake Watch', 'mobile', ['Wearable']], ['Mây Pay Icons', 'icon', ['Bộ icon']],
];
const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const sampleProjects: Project[] = names.map(([title, category, tags], i) => ({
  title, slug: slugify(title), category, tags, year: String(2025 - Math.floor(i / 4)), featured: i < 2,
  summary: 'Thiết kế lại luồng chuyển tiền để người dùng lớn tuổi hoàn tất giao dịch chỉ trong 3 bước.',
  status: category === 'mobile' ? 'Đã có trên App store' : 'Đang hoạt động',
  role: 'Product Designer', period: '03 — 08 / 2025', platform: 'iOS, Android', team: '1 designer, 4 dev, 1 PM', tools: 'Figma, Maze, GitHub',
  stores: ['apple', 'ch-play'], appStoreUrl: 'https://apps.apple.com', chPlayUrl: 'https://play.google.com/store',
  figmaTitle: title + ' · UI Kit & Prototype', githubRepo: 'ten-github/' + slugify(title) + '-ui',
  githubDescription: 'Bộ component của dự án, kèm Storybook và bài kiểm tra tương phản.', githubLanguage: 'TypeScript',
  results: [{ value: '3 bước', label: 'thay cho 7 bước trước đây' }, { value: '+41%', label: 'tỉ lệ hoàn tất giao dịch' }, { value: '−58%', label: 'cuộc gọi hỗ trợ về chuyển tiền' }],
  body,
}));
