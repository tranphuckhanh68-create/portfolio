# Portfolio (Astro + Sanity)

Trang web đọc danh sách dự án từ Sanity. Khi chưa khai báo mã project Sanity, trang dùng dữ liệu mẫu trong `src/data/sample.ts` để bạn vẫn chạy và xem được.

## Cấu trúc

```
src/components/atoms/       Cấp 1: Button, Chip, Icon, LinkButton, MetaItem, ResultTile, Shot...
src/components/molecules/   Cấp 2: ProjectCard, Pagination, Breadcrumb, Quote, FigmaEmbed, GithubRepoCard...
src/components/organisms/   Cấp 3: NavBar, Footer, ProcessCard, ProjectsList
src/pages/                  index (home), du-an (tổng quan), du-an/[slug] (chi tiết), 404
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

Trong Studio, mỗi dự án có 4 nhóm ô: Thông tin chính, Thông tin phụ, Figma & GitHub, Nội dung bài.
Phần **Nội dung bài** là danh sách khối: bắt đầu bằng "Phần mới" (tiêu đề + đoạn văn), rồi thêm bên dưới các khối Một ảnh lớn, Hai ảnh cạnh nhau, Bộ ảnh màn hình hoặc Trích dẫn. Mỗi "Phần mới" tự thành một mục trong mục lục của trang.

Trang tổng quan hiện 10 dự án mỗi trang và tự thêm trang khi vượt quá 10.

## Đưa lên mạng

1. **Studio:** đã đưa lên https://tranphuckhanh-portfolio.sanity.studio. Khi sửa mẫu nhập liệu, vào `studio` chạy `npx sanity login` rồi `npm run deploy` để cập nhật.
2. **Trang web:** đưa thư mục `portfolio` lên một repo GitHub, kết nối repo với Netlify (hoặc Cloudflare Pages, Vercel). Lệnh build `npm run build`, thư mục xuất `dist`. Khai báo hai biến môi trường `SANITY_PROJECT_ID` và `SANITY_DATASET`.
3. **Tự cập nhật khi đăng bài:** trang là trang tĩnh, nên cần build lại sau mỗi lần Publish. Tạo một *build hook* ở nơi lưu trữ, rồi vào sanity.io/manage → API → Webhooks, dán địa chỉ hook đó. Từ đó mỗi lần Publish, trang tự build lại sau khoảng một phút.

## Việc còn để ngỏ

- Nội dung trang home (số liệu, kỹ năng, kinh nghiệm) còn viết trong `src/pages/index.astro`, chưa đưa vào Sanity.
- Nút VN/ENG chưa có bản tiếng Anh.
- Font: trang gọi Clash Grotesk VN đang cài trên máy; người khác sẽ thấy Be Vietnam Pro. Muốn nhúng font thì kiểm tra giấy phép trước.
- Các link "Gửi một email", "Sơ yếu lý lịch" và mạng xã hội chưa trỏ ra ngoài.
