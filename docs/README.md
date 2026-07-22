# Web Quán Coffee & Bữa Sáng

## 1. Giới thiệu

Website này là một nền tảng trình diễn cho quán cà phê bán đồ uống và phục vụ bữa sáng. Mục tiêu là xây dựng trải nghiệm trực quan, hấp dẫn và dễ tương tác, giúp khách hàng đặt hàng nhanh chóng và tìm hiểu menu một cách rõ ràng.

## 2. Mục tiêu chính

- Giới thiệu thương hiệu quán coffee.
- Trưng bày thực đơn cà phê và các món bữa sáng.
- Hỗ trợ đặt hàng nhanh hoặc liên hệ đặt giao hàng.
- Tạo cảm giác ấm cúng, gần gũi và ngon miệng.

## 3. Tính năng chính

- Trang chủ giới thiệu quán, ưu đãi và điểm nhấn đồ uống.
- Menu cà phê: các loại espresso, cappuccino, latte, cold brew, v.v.
- Menu bữa sáng: bánh mì, sandwich, bánh ngọt, cháo, trứng, salad.
- Trang chi tiết món ăn với hình ảnh, mô tả, giá cả.
- Tùy chọn đặt hàng trực tuyến hoặc gọi đặt trước.
- Khu vực phản hồi/đánh giá khách hàng.
- Thông tin liên hệ và giờ mở cửa.

## 4. Cấu trúc dự án

- `index.html`: Trang chủ tổng quan, header, banner, menu và footer.
- `menu.html` (nếu có): Trang liệt kê chi tiết menu cà phê và bữa sáng.
- `about.html` (nếu có): Trang giới thiệu quán và câu chuyện thương hiệu.
- `contact.html` (nếu có): Trang thông tin liên hệ và form đặt hàng.
- `styles.css`: File CSS chính cho toàn bộ giao diện.
- `app.js`: File JavaScript xử lý tương tác, đặt hàng và menu động.
- `images/`: Thư mục chứa hình ảnh đồ uống, bữa sáng và banner.
- `data/menus.json` (tùy chọn): File dữ liệu menu, giá và mô tả món.

## 5. Định hướng thiết kế

- Giao diện ấm áp, dùng gam màu cà phê và đất nâu nhẹ.
- Hình ảnh món ăn tươi ngon, sinh động và chất lượng.
- Tổ chức nội dung rõ ràng: menu, giá, giới thiệu, liên hệ.
- Thiết kế responsive, hiển thị tốt trên cả điện thoại và máy tính.

## 5. Kiến trúc nội dung

1. Header
   - Logo quán.
   - Menu điều hướng: Trang chủ, Menu, Bữa sáng, Đặt hàng, Liên hệ.
2. Banner chính
   - Thông điệp chào mừng: "Coffee ngon, bữa sáng tròn vị".
   - Nút hành động: "Xem thực đơn" hoặc "Đặt ngay".
3. Giới thiệu quán
   - Lời dẫn ngắn về phong cách và tinh thần quán.
4. Menu cà phê
   - Danh sách món theo nhóm: cà phê nóng, cà phê lạnh, đồ uống đặc biệt.
5. Menu bữa sáng
   - Các lựa chọn ăn sáng nhanh, ăn sáng kiểu Tây, ăn sáng kiểu Việt.
6. Ưu đãi và combo
   - Combo cafe + bữa sáng.
   - Khuyến mãi giờ vàng hoặc mua theo set.
7. Footer
   - Địa chỉ, giờ mở cửa, thông tin liên hệ, mạng xã hội.

## 6. Kịch bản người dùng

- Khách truy cập vào website, xem nhanh menu và ưu đãi.
- Khách chọn món cà phê và bữa sáng phù hợp.
- Khách xem chi tiết món, giá, thành phần.
- Khách nhấn "Đặt hàng" hoặc gọi điện theo thông tin liên hệ.

## 7. Công nghệ đề xuất

- HTML/CSS/JavaScript cho website tĩnh.
- Framework front-end (tùy chọn): React, Vue hoặc Svelte.
- CSS framework (tùy chọn): Tailwind CSS, Bootstrap hoặc Chakra UI.
- Thiết lập responsive với Grid/Flexbox.

## 8. Hướng dẫn nhanh

1. Tạo cấu trúc thư mục: `index.html`, `styles.css`, `app.js`, `images/`.
2. Xây dựng layout trang chủ với header, banner, menu và footer.
3. Tối ưu cho mobile bằng media query.
4. Thêm nội dung thực đơn bữa sáng và hình ảnh.
5. Kiểm tra trải nghiệm đặt hàng và liên hệ.

## 9. To-do list cho mỗi ngày làm

### Ngày 1
- Xác định yêu cầu cơ bản cho website.
- Thiết kế sơ bộ layout trang chủ.
- Chọn bảng màu và phong cách hình ảnh.
- Tạo cấu trúc HTML cơ bản.

### Ngày 2
- Xây dựng header, banner và phần giới thiệu.
- Tạo menu cà phê và menu bữa sáng.
- Thêm hình ảnh mẫu cho từng món.
- Đảm bảo bố cục responsive trên mobile.

### Ngày 3
- Hoàn thiện trang chi tiết món ăn và giá cả.
- Thêm phần ưu đãi và combo bữa sáng + coffee.
- Tạo form liên hệ hoặc nút đặt hàng.
- Test trải nghiệm người dùng và chỉnh sửa UI.

### Ngày 4
- Tối ưu hiệu năng và load hình ảnh.
- Kiểm tra hiển thị trên nhiều thiết bị.
- Chạy kiểm tra chính tả và nội dung.
- Chuẩn bị tài liệu mô tả dự án.

---

> Đây là phần tài liệu tổng quan ban đầu cho website quán coffee kèm phục vụ bữa sáng. Có thể mở rộng tiếp theo bằng chi tiết UI, flow đặt hàng và nội dung menu cụ thể khi bạn cần.