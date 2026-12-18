// Bài viết trong Figma. Khi Sanity có tài liệu "Bài viết" thì web dùng bài từ Sanity thay cho file này.
// Bản tiếng Anh nằm ở posts.en.ts.
// Bài chưa có "body" sẽ hiện nhãn "Sắp đăng" và chưa bấm vào được.
import type { Post } from '../lib/types';

export const localPosts: Post[] = [
  {
    slug: 'dat-ten-design-token', title: 'Đặt tên design token để dev không phải hỏi lại', category: 'design-system', tags: ['Design token'], minutes: 3, cover: '/img/art-3.webp',
    summary: 'Ba lớp token, một công thức đặt tên và những lỗi hay gặp khi bàn giao.',
    body: [
      { type: 'section', title: 'Vì sao cái tên quan trọng', text: 'Token là chỗ designer và dev nói cùng một thứ tiếng. Nếu tên chỉ tả màu, như orange/500, người đọc phải đoán màu đó dùng ở đâu. Nếu tên nói lên vai trò, họ dùng được ngay.' },
      { type: 'quote', text: 'Phải mở Figma mới hiểu tên token thì cái tên đó chưa xong.' },
      { type: 'section', title: 'Ba lớp token', text: 'Mình chia token thành ba lớp. Mỗi lớp lấy giá trị từ lớp đứng trước nó, nên đổi màu thương hiệu chỉ cần sửa một chỗ.' },
      { type: 'table', rows: [
        { name: 'Palette', code: 'orange/500', text: 'Giá trị gốc, không gắn thẳng vào màn hình.' },
        { name: 'Semantic', code: 'surface/brand/default', text: 'Vai trò của màu trong giao diện.' },
        { name: 'Component', code: 'cta/primary/surface', text: 'Dùng cho đúng một thành phần.' },
      ] },
      { type: 'section', title: 'Công thức đặt tên', text: 'Mình ghép tên từ ba phần, đi từ rộng đến hẹp. Đọc từ trái sang phải là biết token dùng ở đâu, cho việc gì và trong trạng thái nào.' },
      { type: 'formula', rows: [
        { code: 'surface', name: 'Nhóm', text: 'Dùng cho nền, chữ hay viền' },
        { code: 'brand', name: 'Vai trò', text: 'Ý nghĩa trong giao diện' },
        { code: 'hover', name: 'Trạng thái', text: 'Mặc định, rê chuột, nhấn, lỗi' },
      ] },
      { type: 'text', text: 'Ghép lại, ta có surface/brand/hover: màu nền thương hiệu khi người dùng rê chuột vào.' },
      { type: 'section', title: 'Những lỗi hay gặp' },
      { type: 'list', items: ['Đặt tên semantic theo màu, đến khi đổi màu thì tên thành sai.', 'Tạo token riêng cho một màn hình duy nhất, thư viện phình ra rất nhanh.', 'Đổi tên token mà không báo dev, khiến code và Figma lệch nhau.', 'Gắn thẳng mã màu vào layer vì đang vội.'] },
      { type: 'section', title: 'Checklist trước khi bàn giao' },
      { type: 'list', items: ['Mọi màu, khoảng cách và bo góc trong màn hình đều gắn token.', 'Token nào cũng có phạm vi sử dụng rõ ràng.', 'Các trạng thái hover, nhấn, lỗi và vô hiệu đều có token.', 'Có một dòng mô tả cho những tên dễ gây nhầm.', 'Dev đã xem danh sách tên trước khi bắt đầu code.'] },
    ],
  },
  {
    slug: 'nghien-cuu-mot-tuan', title: 'Nghiên cứu người dùng khi chỉ có một tuần', category: 'ux-research', tags: ['Phỏng vấn'], minutes: 3, cover: '/img/art-1.webp',
    summary: 'Chọn đúng câu hỏi, gặp đúng người và biến ghi chú thành quyết định thiết kế.',
    body: [
      { type: 'section', title: 'Bắt đầu từ quyết định', text: 'Một tuần không đủ để hiểu hết người dùng, nhưng đủ để trả lời tốt một câu hỏi. Trước khi hẹn gặp ai, mình viết ra quyết định mà cả đội phải chốt vào cuối tuần, rồi tự hỏi: còn thiếu thông tin gì để chốt?' },
      { type: 'quote', text: 'Nếu câu trả lời nào cũng không làm đổi thiết kế, thì câu hỏi đó chưa cần hỏi.' },
      { type: 'section', title: 'Kế hoạch năm ngày', text: 'Mỗi ngày có một kết quả cụ thể, để việc không dồn hết vào cuối tuần.' },
      { type: 'table', rows: [
        { name: 'Thứ Hai', code: 'Câu hỏi', text: 'Thống nhất quyết định cần chốt, chọn người cần gặp và gửi lời mời.' },
        { name: 'Thứ Ba', code: 'Kịch bản', text: 'Viết 6 đến 8 câu hỏi mở, hỏi thử một đồng nghiệp.' },
        { name: 'Thứ Tư, Năm', code: 'Phỏng vấn', text: 'Nói chuyện với khoảng năm người trong cùng một nhóm người dùng.' },
        { name: 'Thứ Sáu', code: 'Quyết định', text: 'Gom ghi chú, rút kết luận và chia sẻ với cả đội.' },
      ] },
      { type: 'section', title: 'Hỏi về chuyện đã xảy ra', text: 'Người ta đoán hành vi tương lai của mình không giỏi, nhưng nhớ lần gần nhất khá rõ. Thay vì hỏi "Bạn có dùng tính năng này không?", mình hỏi "Kể mình nghe lần gần nhất bạn làm việc đó". Chi tiết trong câu chuyện mới là thứ dùng được.' },
      { type: 'section', title: 'Từ ghi chú đến quyết định', text: 'Sau mỗi buổi, mình dành 15 phút viết lại điều đáng chú ý khi còn nhớ rõ. Cuối tuần, mình gom các ý giống nhau rồi viết mỗi nhóm thành một câu có ba phần.' },
      { type: 'formula', rows: [
        { code: 'Quan sát', name: 'Thấy gì', text: 'Điều nhiều người cùng làm hoặc cùng nói' },
        { code: 'Lý do', name: 'Vì sao', text: 'Điều khiến họ làm như vậy' },
        { code: 'Quyết định', name: 'Làm gì', text: 'Thiết kế sẽ thay đổi ra sao' },
      ] },
      { type: 'section', title: 'Những điều cần nhớ' },
      { type: 'list', items: ['Năm cuộc phỏng vấn giúp thấy vấn đề, không chứng minh được tỉ lệ phần trăm.', 'Mời dev hoặc PM nghe ít nhất một buổi, để họ nghe trực tiếp từ người dùng.', 'Ghi rõ điều mình chưa biết, để không ai nhầm phỏng đoán với kết luận.'] },
    ],
  },
  {
    slug: 'dinh-huong-visual', title: 'Định hướng visual cho một ứng dụng mới', category: 'mobile', tags: ['Visual'], minutes: 3, cover: '/img/art-2.webp',
    summary: 'Từ mood board đến màn hình đầu tiên mà cả đội cùng hiểu một hướng.',
    body: [
      { type: 'section', title: 'Chọn từ trước, chọn ảnh sau', text: 'Mood board rất dễ thành một thư mục ảnh đẹp. Mình bắt đầu bằng ba tính từ tả cảm giác ứng dụng nên có, và một tính từ cần tránh. Ví dụ: bình tĩnh, rõ ràng, ấm áp, và không trẻ con. Ảnh nào thêm vào sau đó cũng phải hợp với những từ này.' },
      { type: 'section', title: 'Mood board có lý do', text: 'Với mỗi ảnh tham khảo, mình ghi rõ đang mượn điều gì: độ bo góc, nhịp khoảng trắng hay cách dùng màu. Không có ghi chú, mỗi người trong đội nhìn cùng một ảnh sẽ thấy một điều khác nhau.' },
      { type: 'quote', text: 'Một ảnh kèm một dòng lý do có ích hơn mười ảnh chỉ vì thấy thích.' },
      { type: 'section', title: 'Hai hướng, một màn hình', text: 'Mình chọn màn hình quan trọng nhất và thiết kế theo hai hướng khác hẳn nhau. Cùng một nội dung ở hai bên giúp mọi người so phong cách thay vì tranh luận về tính năng.' },
      { type: 'list', items: ['Dùng nội dung thật, không dùng chữ giả.', 'Chọn màn hình nhiều thông tin, vì màn hình trống thì phong cách nào cũng đẹp.', 'Thử cả nền sáng và nền tối nếu ứng dụng sẽ có cả hai.', 'Xem trên điện thoại thật, không chỉ trong Figma.'] },
      { type: 'section', title: 'Chốt thành quy tắc', text: 'Khi đã chọn được hướng, mình viết nó thành bộ quy tắc đầu tiên. Lúc này chỉ cần chốt những phần cơ bản.' },
      { type: 'table', rows: [
        { name: 'Màu sắc', code: 'brand, neutral', text: 'Một màu thương hiệu, một dải màu trung tính và các màu trạng thái.' },
        { name: 'Kiểu chữ', code: 'title, body, caption', text: 'Ba hoặc bốn cỡ chữ là đủ để bắt đầu.' },
        { name: 'Hình khối', code: 'radius, icon', text: 'Một độ bo góc và một độ dày nét icon.' },
      ] },
      { type: 'text', text: 'Những màn hình tiếp theo sẽ cho thấy còn thiếu quy tắc nào. Bổ sung khi cần nhanh hơn là cố nghĩ hết từ đầu.' },
    ],
  },
  {
    slug: 'thiet-ke-paywall', title: 'Thiết kế paywall rõ ràng, dễ chọn', category: 'mobile', tags: ['Premium'], minutes: 3, cover: '/img/art-4.webp',
    summary: 'Trình bày gói, giá và quyền lợi để người dùng tự tin quyết định.',
    body: [
      { type: 'section', title: 'Người dùng muốn biết gì', text: 'Đứng trước paywall, người dùng thường có ba câu hỏi: mình được gì, hết bao nhiêu, và có huỷ được không? Một màn hình tốt trả lời cả ba trước khi họ phải cuộn hay bấm.' },
      { type: 'section', title: 'Lợi ích trước, tính năng sau', text: '"Xuất file không giới hạn" là tính năng. "Gửi file cho khách mà không dính watermark" là lợi ích. Mình viết ba hoặc bốn lợi ích bằng lời người dùng hay nói, và đặt lên đầu điều liên quan đến việc họ vừa làm.' },
      { type: 'section', title: 'Giá phải dễ so sánh', text: 'Gói năm thường được quy ra giá mỗi tháng để trông nhỏ hơn. Làm vậy cũng được, miễn là tổng số tiền sẽ bị trừ hiện rõ ngay bên cạnh.' },
      { type: 'table', rows: [
        { name: 'Tên gói', code: 'Gói năm', text: 'Ngắn gọn, nói đúng thời hạn.' },
        { name: 'Số tiền trừ', code: 'Tổng tiền', text: 'Đúng số tiền rời khỏi tài khoản, cỡ chữ dễ đọc.' },
        { name: 'Quy đổi', code: 'Mỗi tháng', text: 'Chỉ để so sánh, nhỏ hơn tổng tiền.' },
      ] },
      { type: 'quote', text: 'Nếu người dùng bất ngờ khi thấy hoá đơn, paywall đã thất bại, dù họ có bấm mua.' },
      { type: 'section', title: 'Những điều mình tránh' },
      { type: 'list', items: ['Giấu nút đóng hoặc để màu quá nhạt.', 'Đồng hồ đếm ngược cho một ưu đãi không bao giờ hết.', 'Chọn sẵn gói đắt nhất mà không cho thấy rõ điều đó.', 'Câu từ chối khiến người dùng thấy có lỗi.'] },
      { type: 'section', title: 'Trước khi phát hành' },
      { type: 'list', items: ['Ngày gia hạn và cách huỷ nằm cùng màn hình với nút mua.', 'Có nút "Khôi phục giao dịch" cho người đã mua.', 'Đã thiết kế đủ trạng thái đang tải, lỗi thanh toán và thành công.', 'Giá lấy từ cửa hàng ứng dụng, để mỗi nước thấy đúng loại tiền của mình.'] },
    ],
  },
  {
    slug: 'checklist-ban-giao', title: 'Checklist bàn giao thiết kế cho dev', category: 'process', tags: ['Bàn giao'], minutes: 2, cover: '/img/plane.svg',
    summary: 'Những thứ cần có trong file trước khi nhắn “xong rồi nhé”.',
    body: [
      { type: 'section', title: 'Bàn giao là một cuộc trò chuyện', text: 'File thiết kế chỉ là một nửa của việc bàn giao. Nửa còn lại là để người làm hiểu vì sao màn hình trông như vậy. Đây là danh sách mình rà lại trước mỗi lần bàn giao.' },
      { type: 'section', title: 'File gọn gàng' },
      { type: 'list', items: ['Màn hình sẵn sàng để làm nằm ở trang riêng, tách khỏi bản nháp.', 'Tên frame ghi rõ màn hình và trạng thái.', 'Mọi màu, kiểu chữ và khoảng cách đều lấy từ token hoặc style trong thư viện.', 'Đã đặt auto layout, kéo rộng frame là thấy màn hình co giãn ra sao.'] },
      { type: 'section', title: 'Đủ trạng thái', text: 'Dev thường phải hỏi lại vì thiết kế chỉ có trường hợp đẹp nhất. Mình rà từng màn hình theo bảng này.' },
      { type: 'table', rows: [
        { name: 'Trống', code: 'empty', text: 'Chưa có dữ liệu thì người dùng thấy gì và nên làm gì?' },
        { name: 'Đang tải', code: 'loading', text: 'Khung chờ hay vòng xoay, hiện ở đâu.' },
        { name: 'Lỗi', code: 'error', text: 'Mất mạng, nhập sai hoặc không có quyền.' },
        { name: 'Quá dài', code: 'overflow', text: 'Tên dài, số lớn và danh sách rất nhiều mục.' },
      ] },
      { type: 'section', title: 'Ghi chú điều hình không nói được' },
      { type: 'list', items: ['Nút bấm dẫn tới đâu và điều gì xảy ra khi thao tác hỏng.', 'Chuyển động kéo dài bao lâu và bắt đầu khi nào.', 'Điều kiện hợp lệ của từng ô nhập.', 'Phần nào chưa làm trong đợt này.'] },
      { type: 'quote', text: 'Câu hỏi dev phải hỏi đến lần thứ hai nên trở thành một ghi chú trong file.' },
      { type: 'section', title: 'Sau khi bàn giao', text: 'Mình hẹn một buổi ngắn để đi qua file cùng dev, rồi xem bản chạy thật trước khi phát hành. Sửa những chỗ lệch nhỏ khi code còn mới là rẻ nhất.' },
    ],
  },
  {
    slug: 'dung-ai-trong-quy-trinh', title: 'Dùng AI ở đâu trong quy trình thiết kế', category: 'process', tags: ['AI'], minutes: 3, cover: '/img/hero.svg',
    summary: 'Việc nào giao cho AI được, việc nào designer vẫn nên tự làm.',
    body: [
      { type: 'section', title: 'Hỏi xem ai chịu trách nhiệm', text: 'Mình không chia việc theo kiểu AI làm được hay không, vì ranh giới đó thay đổi liên tục. Mình hỏi: nếu kết quả sai, mình có nhận ra không? Nếu có, mình giao. Nếu không, mình tự làm hoặc hỏi người hiểu việc đó.' },
      { type: 'section', title: 'Việc mình giao cho AI' },
      { type: 'list', items: ['Tóm tắt tài liệu dài, rồi mở lại bản gốc ở những chỗ quan trọng.', 'Gợi ý nhiều cách viết cho một nút bấm hoặc câu báo lỗi.', 'Tạo dữ liệu mẫu đa dạng để thử bố cục.', 'Liệt kê những trạng thái mình có thể đã bỏ sót.', 'Dựng nhanh bản chạy thử để cảm nhận một ý tưởng.'] },
      { type: 'section', title: 'Việc mình tự làm' },
      { type: 'list', items: ['Nói chuyện với người dùng và lắng nghe điều họ không nói ra.', 'Chọn vấn đề nào đáng giải quyết trước.', 'Quyết định bỏ bớt điều gì khỏi màn hình.', 'Chịu trách nhiệm cho bản cuối cùng được phát hành.'] },
      { type: 'quote', text: 'AI giúp mình có nhiều lựa chọn hơn. Chọn vẫn là việc của mình.' },
      { type: 'section', title: 'Một yêu cầu tốt có ba phần', text: 'Kết quả mơ hồ thường đến từ yêu cầu mơ hồ. Mình luôn đưa đủ ba phần dưới đây.' },
      { type: 'formula', rows: [
        { code: 'Bối cảnh', name: 'Cho ai', text: 'Người dùng là ai, đang ở bước nào' },
        { code: 'Giới hạn', name: 'Ràng buộc', text: 'Độ dài, giọng văn và những gì đã có' },
        { code: 'Mẫu', name: 'Ví dụ', text: 'Một kết quả tốt để làm theo' },
      ] },
      { type: 'section', title: 'Hai thói quen nên giữ', text: 'Không dán dữ liệu khách hàng hay thông tin mật vào công cụ mà công ty chưa cho phép. Và luôn kiểm tra lại con số, trích dẫn ở nguồn gốc, vì AI có thể sai với giọng rất chắc chắn.' },
    ],
  },
  {
    slug: 'bao-cao-hang-ngay', title: 'Báo cáo hằng ngày khi làm việc từ xa', category: 'process', tags: ['Từ xa'], minutes: 2, cover: '/img/char-email.svg',
    summary: 'Một mẫu cập nhật ngắn giúp cả đội luôn biết việc đang ở đâu.',
    body: [
      { type: 'section', title: 'Vì sao nên viết mỗi ngày', text: 'Ở văn phòng, mọi người biết bạn đang làm gì chỉ nhờ đi ngang qua bàn. Khi làm từ xa, im lặng dễ bị hiểu là đang kẹt. Vài dòng cuối ngày giúp bớt tin nhắn hỏi thăm tiến độ, và giúp cả đội sắp xếp việc của nhau.' },
      { type: 'section', title: 'Mẫu mình dùng', text: 'Ba phần, mỗi phần một hoặc hai dòng. Viết chưa tới năm phút, đọc còn nhanh hơn.' },
      { type: 'formula', rows: [
        { code: 'Xong', name: 'Hôm nay', text: 'Việc đã hoàn thành, kèm link để xem' },
        { code: 'Tiếp', name: 'Ngày mai', text: 'Việc quan trọng nhất sẽ làm' },
        { code: 'Cần', name: 'Đang chờ', text: 'Ai cần trả lời điều gì, trước lúc nào' },
      ] },
      { type: 'section', title: 'Ví dụ' },
      { type: 'list', items: ['Xong: màn hình đăng ký và các trạng thái lỗi, có kèm link file.', 'Tiếp: luồng đặt lại mật khẩu.', 'Cần: PM xác nhận có làm đăng ký bằng số điện thoại không, trước trưa mai.'] },
      { type: 'quote', text: '“Đang làm màn đăng ký” cho biết bạn bận. “Xong trạng thái lỗi, đang chờ nội dung” cho biết việc ở đâu.' },
      { type: 'section', title: 'Giữ cho nhẹ nhàng' },
      { type: 'list', items: ['Viết về kết quả, không viết về số giờ làm.', 'Đăng ở một chỗ cố định để ai cũng xem lại được.', 'Việc gấp thì báo ngay, đừng để dành đến lúc viết báo cáo.', 'Hôm nào không có gì mới, một dòng nói vậy là đủ.'] },
    ],
  },
];
