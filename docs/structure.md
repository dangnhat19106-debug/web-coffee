# Cấu trúc khung dự án Web Quán Coffee & Bữa Sáng

## Tổng quan

Thư mục `docs/` chứa hai file tài liệu:

- `docs/docs.md`: Tài liệu tổng quan, mục tiêu, tính năng và to-do list.
- `docs/structure.md`: Cấu trúc khung dự án và file cần có.

## Cấu trúc dự án đề xuất

- `index.html`: Trang chủ tổng quan, header, banner, menu và footer.
- `menu.html` (tùy chọn): Trang liệt kê chi tiết menu cà phê và bữa sáng.
- `about.html` (tùy chọn): Trang giới thiệu quán và câu chuyện thương hiệu.
- `contact.html` (tùy chọn): Trang thông tin liên hệ và form đặt hàng.
- `styles.css`: File CSS chính cho toàn bộ giao diện.
- `app.js`: File JavaScript xử lý tương tác và đặt hàng.
- `images/`: Thư mục chứa hình ảnh đồ uống, bữa sáng và banner.
- `data/menus.json` (tùy chọn): File dữ liệu menu, giá và mô tả món.

## Cấu trúc folder đề xuất

project-root/

- `docs/`
  - `docs.md`
  - `structure.md`
- `index.html`
- `menu.html` (nếu cần)
- `about.html` (nếu cần)
- `contact.html` (nếu cần)
- `styles.css`
- `app.js`
- `images/`
- `data/`
  - `menus.json` (nếu sử dụng dữ liệu động)

## Giải thích vai trò các thành phần

- `index.html`: Là trang chính đón khách; chứa phần giới thiệu, menu tóm tắt và CTA.
- `menu.html`: Nếu website cần trang riêng để hiển thị menu chi tiết.
- `about.html`: Giải thích câu chuyện quán, giá trị thương hiệu và phong cách phục vụ.
- `contact.html`: Cung cấp thông tin liên hệ, địa chỉ, giờ mở cửa và form đặt hàng.
- `styles.css`: Các quy tắc giao diện, kiểu chữ, màu sắc và responsive.
- `app.js`: Xử lý click, mở menu, form đặt hàng, hoặc dữ liệu động.
- `images/`: Lưu trữ ảnh banner, ảnh đồ uống, ảnh món ăn, logo.
- `data/menus.json`: Dùng nếu bạn muốn quản lý menu bằng file dữ liệu JSON thay vì cứng trong HTML.

## Lời khuyên

- Giữ file CSS rõ ràng, tách phần layout và kiểu dáng.
- Dùng `images/` để quản lý ảnh tốt hơn; đặt tên dễ hiểu.
- Nhóm các trang HTML theo mục tiêu nếu website mở rộng.
- Nếu dùng JavaScript, để `app.js` chịu trách nhiệm tương tác và dữ liệu động.
