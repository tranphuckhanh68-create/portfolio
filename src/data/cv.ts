// Nội dung CV trong popup, khớp với hai file PDF trong public/cv
export type Job = { period: string; mode: string; company: string; role: string; intro: string; points: string[]; products: string };
export type Resume = {
  name: string; title: string; contact: [string, string, string?][]; aboutLabel: string; about: string; expLabel: string; jobs: Job[];
  lists: { label: string; items: string[] }[]; eduLabel: string; edu: string[]; linksLabel: string;
};
// Tên có đường dẫn trong CV (sản phẩm đã làm, chứng chỉ)
export const CV_LINKS: Record<string, string> = {
  'ano.trade': 'https://ano.trade/',
  'gate.com': 'https://www.gate.com/',
  'Case study Gate Rebranding': 'https://hanhthikve.netlify.app/du-an/gate-rebranding/',
  'Gate Rebranding case study': 'https://hanhthikve.netlify.app/en/du-an/gate-rebranding/',
  'Prime Fit': 'https://www.figma.com/design/pK46i92eAuGGVkbS348cNM/K001?node-id=0-1',
  Lazhost: 'https://pms.lazhost.io.vn/',
  'Danang Fantasticity': 'https://danangfantasticity.com/en',
  'dynuinmedia.com': 'https://dynuinmedia.com/publishers/',
};
export const CERTS = 'https://www.linkedin.com/in/rintran/details/certifications/';
export const resume: Record<'vn' | 'en', Resume> = {
  vn: {
    name: 'Trần Phúc Khánh', title: 'Product Designer & Design Lead',
    contact: [['Email', 'tranphuckhanh68@gmail.com', 'mailto:tranphuckhanh68@gmail.com'], ['Điện thoại / Zalo', '(+84) 867 689 482', 'tel:+84867689482'], ['Telegram', '@axestudio68', 'https://t.me/axestudio68'], ['Portfolio', 'hanhthikve.netlify.app', 'https://hanhthikve.netlify.app/']],
    aboutLabel: 'Giới thiệu',
    about: 'Xin chào 🎉, mình là Trần Phúc Khánh, một Product Designer với hơn 6 năm kinh nghiệm trong các sản phẩm SaaS, ứng dụng di động, giao dịch P2P, web3 và hệ thống booking. Mình đi cùng sản phẩm từ nghiên cứu, luồng người dùng đến giao diện hoàn chỉnh, và xây design system giúp cả đội làm việc nhanh, nhất quán.',
    expLabel: 'Kinh nghiệm làm việc',
    jobs: [
      { period: '10/2026 – Nay', mode: 'Hợp đồng, làm từ xa', company: 'Moebit', role: 'Senior Product Designer', intro: 'Các sản phẩm số cho ACV (Cảng hàng không Việt Nam).', points: ['Thiết kế trải nghiệm đổi điểm dành cho hành khách tại sân bay.', 'Thiết kế các cổng quản trị (admin) cho hệ thống, đưa nghiệp vụ phức tạp về những màn hình rõ ràng, nhất quán.', 'Giữ vai trò chủ chốt trong dự án rebranding sản phẩm số.', 'Quản lý design system dùng chung giữa các sản phẩm.', 'Chạy A/B Testing để chọn phương án thiết kế, và thiết kế theo chuẩn Accessibility (WCAG).', 'Đánh giá sản phẩm sau khi ra mắt bằng các chỉ số Task Success Rate, Completion Time, Error Rate và Drop-off Rate.', 'Làm việc từ xa, báo cáo công việc hằng ngày để cả đội luôn nắm tiến độ.'], products: 'Đổi điểm tại sân bay, cổng quản trị hệ thống' },
      { period: '09/2026 – Nay', mode: 'Bán thời gian', company: 'Lutech', role: 'Design Lead, Mobile App', intro: 'Dẫn dắt thiết kế cho nhóm ứng dụng native iOS và Android, song song với công việc chính.', points: ['Định hướng visual cho từng ứng dụng, từ ý tưởng đầu tiên đến giao diện cuối.', 'Xây dựng kịch bản tiếp cận người dùng với gói Premium và quảng cáo, rồi thiết kế luồng mua gói và hiển thị ads.', 'Giữ vai trò chủ chốt trong dự án rebranding các ứng dụng.', 'Chạy A/B Testing để chọn phương án thiết kế, và thiết kế theo chuẩn Accessibility (WCAG).', 'Đánh giá ứng dụng sau khi ra mắt bằng các chỉ số Task Success Rate, Completion Time, Error Rate và Drop-off Rate.', 'Lên kế hoạch triển khai cho team, điều phối dự án và quản lý đội nhóm.'], products: 'AI Chat, AI Hair, GLP (sức khỏe), Subscriptions Management, Alarm Clock (báo thức), Holy Quran, AreaMap' },
      { period: '05/2023 – 09/2026', mode: 'Toàn thời gian', company: 'Nevel', role: 'Product Designer', intro: 'Công việc chính: sản phẩm SaaS, nền tảng giao dịch P2P, website và ứng dụng fitness.', points: ['Cùng BA phân tích yêu cầu và logic nghiệp vụ, biến vấn đề của người dùng thành cơ hội cho sản phẩm.', 'Xây dựng persona, user flow, site map, storyboard và wireframe làm nền cho từng sản phẩm.', 'Dẫn dắt UI từ ý tưởng, mood board đến hình ảnh hoàn thiện.', 'Thiết kế lại giao diện gate.com trong dự án rebranding, với Nevel là đơn vị outsource: trang chủ, bộ icon menu và toàn bộ UI còn lại, trên cả PC và mobile.', 'Xây dựng design system gồm guideline, semantic token, variables và variants, giúp bàn giao cho dev trơn tru hơn.', 'Ứng dụng AI để tối ưu tài liệu và phác thảo sơ đồ người dùng.', 'Lên kế hoạch công việc hằng tuần và lộ trình phát triển cho từng thành viên.'], products: 'ano.trade, gate.com, Case study Gate Rebranding, Prime Fit' },
      { period: '06/2022 – 05/2023', mode: 'Marketing agency', company: 'Plan A Marketing', role: 'User Interface Designer', intro: 'Website, dashboard và branding cho khách hàng của agency.', points: ['Nghiên cứu sản phẩm tương tự, luồng sử dụng và phản hồi người dùng để định hình MVP.', 'Thiết kế landing page hiển thị tốt trên nhiều thiết bị, chuẩn SEO, đúng thương hiệu và thông điệp của khách hàng.', 'Thiết kế luồng dashboard khách sạn: mini-bar, gift shop, quản lý phòng và đặt dịch vụ F&B.', 'Phát triển và duy trì thư viện design system cùng BA, PM, PO, SEO và marketing.'], products: 'Lazhost, Danang Fantasticity, Toomsara, Chân Trời Góc Bể, Lady Fit' },
      { period: '03/2020 – 03/2022', mode: 'CPA network', company: 'Dynu In Media', role: 'Web Designer', intro: 'Mạng lưới CPA toàn cầu, kết nối nhà quảng cáo và publisher.', points: ['Thiết kế website công ty từ nghiên cứu, wireframe đến bản UI hoàn chỉnh đầu tiên.', 'Đo tốc độ tải trang, hiệu năng trên các thiết bị, thời lượng phiên và lưu lượng để rút ra insight người dùng.', 'Đề xuất key visual và thiết kế ấn phẩm thương hiệu cho mạng xã hội.', 'Học cùng mentor về visual design, UX và nền tảng design system.'], products: 'dynuinmedia.com' },
    ],
    lists: [
      { label: 'Kỹ năng', items: ['Thiết kế sản phẩm', 'Design systems', 'Nghiên cứu UX', 'Key visual', 'Atomic Design', 'Auto layout', 'Prototyping', 'Quản lý đội nhóm', 'Ứng dụng AI'] },
      { label: 'Công cụ', items: ['Figma', 'Photoshop', 'Illustrator', 'Claude'] },
      { label: 'Lĩnh vực', items: ['Tài chính', 'Hàng không', 'Sức khỏe', 'Giáo dục', 'Thể thao', 'Thể hình', 'Gaming'] },
    ],
    eduLabel: 'Học vấn', edu: ['Đại học FPT Đà Nẵng', 'Cao đẳng, ngành Thương mại điện tử, xếp loại Giỏi', 'Chứng chỉ Google trên Coursera'], linksLabel: 'Liên kết',
  },
  en: {
    name: 'Tran Phuc Khanh', title: 'Product Designer & Design Lead',
    contact: [['Email', 'tranphuckhanh68@gmail.com', 'mailto:tranphuckhanh68@gmail.com'], ['Phone / Zalo', '(+84) 867 689 482', 'tel:+84867689482'], ['Telegram', '@axestudio68', 'https://t.me/axestudio68'], ['Portfolio', 'hanhthikve.netlify.app', 'https://hanhthikve.netlify.app/']],
    aboutLabel: 'Profile',
    about: 'Hi 🎉, my name is Tran Phuc Khanh. I’m a Product Designer with 6+ years of experience across SaaS, mobile apps, P2P trading and booking platforms. I take products from research and user flows to polished UI, and build the design systems that keep teams fast and consistent.',
    expLabel: 'Experience',
    jobs: [
      { period: 'Oct 2026 – Present', mode: 'Contract, remote', company: 'Moebit', role: 'Senior Product Designer', intro: 'Digital products for ACV (Airports Corporation of Vietnam).', points: ['Design the points redemption experience passengers use at the airport.', 'Design the admin portals behind these systems, turning complex operations into clear, consistent screens.', 'Play a key role in rebranding the digital products.', 'Manage the design system shared across products.', 'Run A/B tests to choose between design options, and design to Accessibility (WCAG) standards.', 'Measure each product after launch with Task Success Rate, Completion Time, Error Rate and Drop-off Rate.', 'Work fully remotely, with daily progress reports that keep the team aligned.'], products: 'Airport points redemption, admin portals' },
      { period: 'Sep 2026 – Present', mode: 'Part-time', company: 'Lutech', role: 'Design Lead, Mobile Apps', intro: 'Lead design for a portfolio of native iOS and Android apps, alongside my main job.', points: ['Set the visual direction for each app, from first concept to final UI.', 'Map how users reach premium plans and ads, then design the paywall and ad flows.', 'Play a key role in rebranding the apps.', 'Run A/B tests to choose between design options, and design to Accessibility (WCAG) standards.', 'Measure each app after launch with Task Success Rate, Completion Time, Error Rate and Drop-off Rate.', 'Plan the team’s roadmap, run projects and manage the design team day to day.'], products: 'AI Chat, AI Hair, GLP (health), Subscriptions Management, Alarm Clock, Holy Quran, AreaMap' },
      { period: 'May 2023 – Sep 2026', mode: 'Full-time', company: 'Nevel', role: 'Product Designer', intro: 'My main role, covering SaaS products, P2P trading platforms, web and fitness.', points: ['Worked with business analysts on requirements and business logic, turning user problems into product opportunities.', 'Created personas, user flows, site maps, storyboards and low-fidelity wireframes as the base for each product.', 'Led UI from ideation and mood board to final visuals.', 'Redesigned gate.com for its rebranding, with Nevel as the outsourcing partner: the homepage, the menu icon set and all remaining UI, on desktop and mobile.', 'Built a design system with guidelines, semantic tokens, variables and variants, making handoff to developers smoother.', 'Used AI to refine documents and sketch user diagrams.', 'Planned the team’s weekly work and a growth roadmap for each member.'], products: 'ano.trade, gate.com, Gate Rebranding case study, Prime Fit' },
      { period: 'Jun 2022 – May 2023', mode: 'Marketing agency', company: 'Plan A Marketing', role: 'User Interface Designer', intro: 'Websites, dashboards and branding for agency clients.', points: ['Studied comparable products, their flows and user feedback to shape the MVP.', 'Designed responsive, SEO-friendly landing pages that carry each client’s brand and message.', 'Designed hotel dashboard flows: mini-bar, gift shop, room management and F&B booking.', 'Maintained the design system library with BA, PM, PO, SEO and marketing teams.'], products: 'Lazhost, Danang Fantasticity, Toomsara, Chan Troi Goc Be, Lady Fit' },
      { period: 'Mar 2020 – Mar 2022', mode: 'CPA network', company: 'Dynu In Media', role: 'Web Designer', intro: 'A global CPA network connecting advertisers and publishers.', points: ['Took the company website from research and wireframes to its first complete UI.', 'Measured load speed, device performance, session length and traffic to give the business user insights.', 'Proposed key visuals and designed brand materials for social channels.', 'Trained with a mentor in visual design, UX and design system basics.'], products: 'dynuinmedia.com' },
    ],
    lists: [
      { label: 'Skills', items: ['Product design', 'Design systems', 'UX research', 'Key visuals', 'Atomic Design', 'Auto layout', 'Prototyping', 'Team management', 'AI in design'] },
      { label: 'Tools', items: ['Figma', 'Photoshop', 'Illustrator', 'Claude'] },
      { label: 'Industries', items: ['Finance', 'Aviation', 'Health', 'Education', 'Sports', 'Bodybuilding', 'Gaming'] },
    ],
    eduLabel: 'Education', edu: ['FPT University Da Nang', 'Advanced Diploma in E-Commerce, Distinction', 'Google certificates on Coursera'], linksLabel: 'Links',
  },
};

// Các tài liệu ở thanh bên của popup CV (Figma: Document Navigation). file: ảnh tải về, rỗng thì dùng PDF của CV.
export type DocKey = 'resume' | 'transcript' | 'diploma' | 'cert' | 'coursera';
export const DOCS: { key: DocKey; name: string; thumb: string; file?: string; btn?: Record<'vn' | 'en', string> }[] = [
  { key: 'resume', name: 'Resume', thumb: '/img/docs/thumb-resume.webp' },
  { key: 'transcript', name: 'Academic Transcript', thumb: '/img/docs/thumb-transcript.webp', file: '/docs/academic-transcript.jpg', btn: { vn: 'Tải bảng điểm (JPG)', en: 'Download AT (JPG)' } },
  { key: 'diploma', name: 'Advanced Diploma', thumb: '/img/docs/thumb-diploma.webp', file: '/docs/advanced-diploma.jpg', btn: { vn: 'Tải bằng (JPG)', en: 'Download AD (JPG)' } },
  { key: 'cert', name: 'Certificate', thumb: '/img/docs/thumb-certificate.webp', file: '/docs/certificate.jpg', btn: { vn: 'Tải chứng nhận (JPG)', en: 'Download Cert (JPG)' } },
  { key: 'coursera', name: 'Coursera', thumb: '/img/docs/thumb-coursera.webp' },
];

// Huy hiệu "Giấy phép & Chứng chỉ" ở trang chủ và Tiểu sử (Figma: Badge / *). Bấm mở popup CV ở tài liệu doc;
// part: ảnh thứ mấy trong tài liệu đó (trang Certificate có 2 chứng chỉ). hint: chữ cạnh con chuột, tối đa 28 ký tự.
export const BADGES: { img: string; doc: DocKey; part?: number; name: Record<'vn' | 'en', string>; hint: Record<'vn' | 'en', string> }[] = [
  { img: 'gpa', doc: 'transcript', name: { vn: 'Bảng điểm, GPA 8.4', en: 'Academic transcript, GPA 8.4' }, hint: { vn: 'Xem bảng điểm', en: 'View transcript' } },
  { img: 'diploma', doc: 'diploma', name: { vn: 'Bằng Advanced Diploma', en: 'Advanced Diploma' }, hint: { vn: 'Xem bằng', en: 'View diploma' } },
  { img: 'office', doc: 'cert', part: 1, name: { vn: 'Chứng chỉ Tin học văn phòng (MS Office)', en: 'MS Office certificate' }, hint: { vn: 'Xem chứng chỉ MS Office', en: 'View MS Office cert' } },
  { img: 'ape', doc: 'cert', part: 2, name: { vn: 'Chứng chỉ Academic Preparatory English Level 3', en: 'Academic Preparatory English Level 3 certificate' }, hint: { vn: 'Xem chứng chỉ APE', en: 'View APE cert' } },
  { img: 'coursera', doc: 'coursera', name: { vn: 'Chứng chỉ Google trên Coursera', en: 'Google certificates on Coursera' }, hint: { vn: 'Xem chứng chỉ Coursera', en: 'View Coursera certs' } },
];

// Giấy phép và chứng nhận, chép từ LinkedIn. link: trang "Hiển thị thông tin xác thực" của từng chứng chỉ.
export const CERT_LIST: { title: string; org: 'Google' | 'Coursera'; date: string; id: string; link: string }[] = [
  { title: 'Google UX Design', org: 'Google', date: 'Oct 2022', id: 'C5TFJL5NNYZ9', link: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/C5TFJL5NNYZ9' },
  { title: 'Create High-Fidelity Designs and Prototypes in Figma', org: 'Coursera', date: 'Oct 2022', id: 'Y633HUU5VC3G', link: 'https://www.coursera.org/account/accomplishments/certificate/Y633HUU5VC3G' },
  { title: 'Foundations of User Experience (UX) Design', org: 'Coursera', date: 'Oct 2022', id: 'SW83XDTX58DV', link: 'https://www.coursera.org/account/accomplishments/certificate/SW83XDTX58DV' },
  { title: 'Conduct UX Research and Test Early Concepts', org: 'Coursera', date: 'Oct 2022', id: 'CDLTAURUF9TJ', link: 'https://www.coursera.org/account/accomplishments/certificate/CDLTAURUF9TJ' },
  { title: 'Build Wireframes and Low-Fidelity Prototypes', org: 'Coursera', date: 'Oct 2022', id: '4CNT79QPSMYK', link: 'https://www.coursera.org/account/accomplishments/certificate/4CNT79QPSMYK' },
  { title: 'Design a User Experience for Social Good & Prepare for Jobs', org: 'Coursera', date: 'Oct 2022', id: 'LJZE9LQ5GG7C', link: 'https://www.coursera.org/account/accomplishments/certificate/LJZE9LQ5GG7C' },
  { title: 'Start the UX Design Process: Empathize, Define, and Ideate', org: 'Coursera', date: 'Oct 2022', id: 'CAWZJUWPDXHL', link: 'https://www.coursera.org/account/accomplishments/certificate/CAWZJUWPDXHL' },
  { title: 'Responsive Web Design in Adobe XD', org: 'Coursera', date: 'Oct 2022', id: 'CBMEF4JFYULU', link: 'https://www.coursera.org/account/accomplishments/certificate/CBMEF4JFYULU' },
  { title: 'Google UX Design Specialization', org: 'Coursera', date: 'Oct 2022', id: 'C5TFJL5NNYZ9', link: 'https://www.coursera.org/account/accomplishments/specialization/certificate/C5TFJL5NNYZ9' },
];
