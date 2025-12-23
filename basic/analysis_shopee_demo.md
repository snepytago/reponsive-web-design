# Phân tích CSS Giao diện Shopee Product Card

Dưới đây là danh sách các thuộc tính CSS được sử dụng để xây dựng thẻ sản phẩm Shopee, cùng với ý nghĩa và giá trị của chúng.

## 1. Layout & Box Model

1.  **`display: flex`**

    - **Ý nghĩa:** Thiết lập layout Flexbox, giúp căn chỉnh các phần tử con dễ dàng theo hàng hoặc cột.
    - **Áp dụng:** Dùng cho `body` (căn giữa trang), `.shopee-card` (cấu trúc dọc), `.card-price-row` (giá cũ/mới), `.card-footer-row` (sao/đã bán).

2.  **`flex-direction: column`**

    - **Ý nghĩa:** Sắp xếp các phần tử con theo chiều dọc.
    - **Áp dụng:** `.shopee-card`, `.card-content` để xếp tiêu đề, giá, và footer chồng lên nhau.

3.  **`justify-content: space-between`**

    - **Ý nghĩa:** Phân bố đều khoảng cách giữa các phần tử, phần tử đầu ở đầu, phần tử cuối ở cuối.
    - **Áp dụng:** `.card-footer-row` để đẩy phần đánh giá sang trái và "Đã bán" sang phải.

4.  **`align-items: baseline`**

    - **Ý nghĩa:** Căn chỉnh các phần tử theo đường chân chữ (baseline).
    - **Áp dụng:** `.card-price-row` để giá cũ (nhỏ) và giá mới (lớn) nằm trên cùng một dòng kẻ chữ tự nhiên.

5.  **`box-sizing: border-box`**
    - **Ý nghĩa:** Tính kích thước phần tử bao gồm cả padding và border, giúp kích thước không bị phình to ngoài ý muốn.
    - **Áp dụng:** Toàn bộ trang (`*`).

## 2. Positioning (Định vị)

6.  **`position: relative`**

    - **Ý nghĩa:** Thiết lập vị trí tương đối, làm mốc tọa độ cho các phần tử con có `position: absolute`.
    - **Áp dụng:** `.shopee-card`, `.card-image-wrapper`.

7.  **`position: absolute`**

    - **Ý nghĩa:** Định vị tuyệt đối theo phần tử cha gần nhất có `position` khác `static`.
    - **Áp dụng:** `.badge-mall` (nhãn Mall), `.badge-sale` (nhãn giảm giá), `.hover-footer` (nút tìm tương tự).

8.  **`z-index`**
    - **Ý nghĩa:** Xác định thứ tự chồng lớp (layer) của phần tử. Giá trị cao hơn sẽ nằm trên.
    - **Áp dụng:** `.shopee-card:hover` (để thẻ nổi lên trên các thẻ khác), `.badge-mall`.

## 3. Typography (Văn bản)

9.  **`font-size`**

    - **Ý nghĩa:** Kích thước chữ.
    - **Áp dụng:** `.card-title` (12px), `.price-current` (16px), `.sold-count` (10px). Shopee dùng cỡ chữ nhỏ để hiển thị nhiều thông tin.

10. **`line-height`**

    - **Ý nghĩa:** Chiều cao dòng.
    - **Áp dụng:** `.card-title` (14px) để kiểm soát khoảng cách giữa 2 dòng tiêu đề.

11. **`text-decoration: line-through`**

    - **Ý nghĩa:** Gạch ngang chữ.
    - **Áp dụng:** `.price-original` để biểu thị giá gốc đã bị hủy bỏ.

12. **`text-align: right`**
    - **Ý nghĩa:** Căn lề phải văn bản.
    - **Áp dụng:** `.card-location` để đẩy tên địa điểm sang góc phải dưới cùng.

## 4. Visual Effects (Hiệu ứng hình ảnh)

13. **`box-shadow`**

    - **Ý nghĩa:** Tạo bóng đổ cho phần tử.
    - **Áp dụng:** `.shopee-card` (bóng nhẹ), `.shopee-card:hover` (bóng đậm hơn để tạo cảm giác nổi lên).

14. **`border-radius`**

    - **Ý nghĩa:** Bo tròn góc.
    - **Áp dụng:** `.shopee-card` (2px), `.tag-voucher` (1px). Shopee dùng bo góc rất nhẹ.

15. **`object-fit: cover`**
    - **Ý nghĩa:** Giữ tỷ lệ ảnh và cắt bớt phần thừa để lấp đầy khung chứa mà không bị méo.
    - **Áp dụng:** `.card-image` để ảnh sản phẩm luôn vuông vức đẹp mắt.

## 5. Advanced (Nâng cao)

16. **`-webkit-line-clamp: 2`**

    - **Ý nghĩa:** Giới hạn văn bản hiển thị trong 2 dòng, phần thừa sẽ thành dấu "...".
    - **Áp dụng:** `.card-title` để tên sản phẩm dài không phá vỡ layout.

17. **`transform: translateY(...)`**

    - **Ý nghĩa:** Di chuyển phần tử theo trục Y.
    - **Áp dụng:** `.shopee-card:hover` (nhích lên -1px), `.hover-footer` (trượt lên từ dưới).

18. **`transition`**
    - **Ý nghĩa:** Tạo hiệu ứng chuyển đổi mượt mà giữa các trạng thái.
    - **Áp dụng:** `.shopee-card` (hiệu ứng hover), `.hover-footer`.
