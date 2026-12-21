# Portfolio (Astro + Sanity)

Trang web đọc danh sách dự án từ Sanity. Khi chưa khai báo mã project Sanity, trang dùng dữ liệu mẫu trong `src/data/sample.ts` để bạn vẫn chạy và xem được.

## Cấu trúc

```
src/components/atoms/       Cấp 1: Button, Chip, Icon, LinkButton, MetaItem, ResultTile, Shot...
src/components/molecules/   Cấp 2: ProjectCard, BlogCard, ContactForm, TypeTitle (tiêu đề đánh máy), HeroVideo, Toc, Blocks, Pagination, Breadcrumb, Quote, FigmaEmbed, GithubRepoCard...
src/components/organisms/   Cấp 3: NavBar, Footer, ProcessCard, ProjectsList, BlogsList, EmailPopup, CvPopup, Loader (màn hình loading)
src/pages/[...lang]/        index (home), du-an (tổng quan), du-an/[slug] (chi tiết), tieu-su, blogs, blogs/[slug], lien-he, 404
src/styles/                 CSS chia theo trang, index.css gom lại theo thứ tự
src/scripts/                Popup, form email, nút sao chép
src/i18n/                   Tiếng Anh: en.ts chứa bản dịch, index.ts chứa hàm t() và l()
src/data/                   site.ts (email, mạng xã hội, kênh liên hệ), cv.ts (nội dung CV), posts.ts (bài viết mẫu)
public/cv/                  Hai file PDF: CV tiếng Việt và tiếng Anh
src/lib/sanity.ts           Lấy dữ liệu từ Sanity, hoặc dữ liệu mẫu
studio/                     Sanity Studio: trang quản trị để đăng dự án
```

Tên component trùng với tên trên bảng Components trong Figma.

## Chạy trên máy

```
npm install
npm run dev
```

Mở http://localhost:4321.

## Nối với Sanity (làm một lần)

1. Vào thư mục `studio`, cài và đăng nhập (trình duyệt sẽ mở để bạn chọn cách đăng nhập):
   ```
   cd studio
   npm install
   npx sanity login
   ```
2. Tạo project tại https://www.sanity.io/manage (bấm Create new project, dataset đặt là `production`), rồi chép **Project ID**.
3. Tạo file `studio/.env`:
   ```
   SANITY_STUDIO_PROJECT_ID=ma-project-cua-ban
   SANITY_STUDIO_DATASET=production
   ```
4. Tạo file `.env` ở thư mục gốc `portfolio`:
   ```
   SANITY_PROJECT_ID=ma-project-cua-ban
   SANITY_DATASET=production
   ```
5. Mở trang quản trị và đăng dự án đầu tiên:
   ```
   npm run dev
   ```
   Mở http://localhost:3333, bấm **Dự án** rồi tạo mới, điền các ô và bấm **Publish**.
6. Quay lại thư mục `portfolio`, chạy `npm run dev` để thấy dự án vừa đăng.

## Đăng bài viết sau này

Trong Studio, mỗi dự án có 4 nhóm ô: Thông tin chính, Thông tin phụ, Figma & Cửa hàng app, Nội dung bài.
Trong nhóm Figma & Cửa hàng app, tick **App Store** hoặc **CH Play** rồi điền link thì đầu trang dự án hiện nút tương ứng.
Dự án có repo GitHub thì trang tự thêm phần **Mã nguồn**. Giấy phép, số sao, số fork và ngày cập nhật lấy từ GitHub lúc build (`src/lib/github.ts`).
Phần **Nội dung bài** là danh sách khối: bắt đầu bằng "Phần mới" (tiêu đề + đoạn văn), rồi thêm bên dưới các khối Một ảnh lớn, Hai ảnh cạnh nhau, Bộ ảnh màn hình hoặc Trích dẫn. Mỗi "Phần mới" tự thành một mục trong mục lục của trang.

Mỗi dự án có **4 ảnh bìa**, nằm trong Thông tin chính: Trang chủ PC (1308 × 1520), Trang chủ Mobile (668 × 760), Trang dự án PC (2880 × 1440), Trang dự án Mobile (1440 × 960). Ảnh Trang chủ dùng cho mọi thẻ dự án. Thiếu ô nào thì web tạm lấy ảnh ở ô khác.

Trang tổng quan hiện 8 dự án mỗi trang trên máy tính, 4 trên điện thoại, và tự thêm trang khi có nhiều hơn (`PAGE_SIZE` trong `src/lib/types.ts`).

## Bài viết (Blogs)

Trong Studio có thêm loại **Bài viết**. Khi Sanity chưa có bài nào, trang dùng `src/data/posts.ts` (tiếng Việt) và `src/data/posts.en.ts` (tiếng Anh). Bài chưa có nội dung hiện "Sắp đăng" và không bấm vào được.

## Hai ngôn ngữ

Tiếng Việt ở `/`, tiếng Anh ở `/en/`, dùng chung một tệp trang trong `src/pages/[...lang]/`. Thêm câu mới thì viết `t('câu tiếng Việt')` trong trang rồi thêm bản dịch vào `src/i18n/en.ts`.

Nội dung dự án: trong Studio, mỗi ô chữ có thêm ô **(tiếng Anh)** ngay bên dưới. Trang /en dùng ô đó, ô nào trống thì hiện bản tiếng Việt. Sửa câu tiếng Việt thì nhớ sửa luôn ô tiếng Anh.

## Form gửi email

Form dùng Netlify Forms, tên form là `lien-he`. Trong Netlify, vào **Forms** để bật nhận form, rồi thêm thông báo về email của bạn. Chạy trên máy thì form luôn báo "Chưa gửi được", vì không có Netlify nhận thư.

## Đổi CV

Sửa `src/data/cv.ts` cho phần hiện trên web, và thay hai file trong `public/cv/` cho phần tải về.

## Đưa lên mạng

1. **Studio:** đã đưa lên https://hanhthikve.sanity.studio. Khi sửa mẫu nhập liệu, vào `studio` chạy `npx sanity login` rồi `npm run deploy` để cập nhật.
2. **Trang web:** Netlify lấy code từ repo GitHub và đưa lên https://hanhthikve.netlify.app. Lệnh build `npm run build`, thư mục xuất `dist`. Khai báo hai biến môi trường `SANITY_PROJECT_ID` và `SANITY_DATASET`.
3. **Tự cập nhật khi đăng bài:** trang là trang tĩnh, nên cần build lại sau mỗi lần Publish. Tạo một *build hook* ở nơi lưu trữ, rồi vào sanity.io/manage → API → Webhooks, dán địa chỉ hook đó. Từ đó mỗi lần Publish, trang tự build lại sau khoảng một phút.

## Việc còn để ngỏ

- Nội dung trang home (số liệu, kỹ năng, kinh nghiệm) còn viết trong `src/pages/[...lang]/index.astro`, chưa đưa vào Sanity.
- Bài viết đăng trong Sanity mới có một ngôn ngữ. Trang /en/ hiện nguyên văn bài đó cho tới khi bài viết cũng có ô tiếng Anh.
- Font: web nhúng Alexandria (giấy phép mở OFL, đủ dấu tiếng Việt). Không dùng Clash Grotesk VN vì giấy phép của Clash Grotesk cấm sửa font và cấm phát hành bản đã sửa. Đổi font ở biến `--font` trong `src/styles/base.css`.
