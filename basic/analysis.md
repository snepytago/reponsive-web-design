# 📊 PHÂN TÍCH GIAO DIỆN SHOPEE

## 1. HEADER (Thanh trên cùng)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `background-color` | `#ee4d2d` hoặc `#f53d2d` | Màu cam/đỏ đặc trưng Shopee |
| `color` | `#ffffff` | Chữ trắng |
| `padding` | `10px 0` | Khoảng cách trên dưới |
| `font-size` | `12px - 14px` | Cỡ chữ nhỏ cho menu phụ |

```css
.header {
    background-color: #ee4d2d;
    color: #ffffff;
    padding: 10px 0;
}
```

---

## 2. SEARCH BAR (Thanh tìm kiếm)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `background-color` | `#ffffff` | Nền trắng |
| `border-radius` | `2px - 4px` | Bo góc nhẹ |
| `padding` | `10px 15px` | Khoảng cách bên trong |
| `border` | `2px solid #ee4d2d` | Viền màu cam |
| `width` | `70% - 80%` | Chiều rộng thanh tìm kiếm |

```css
.search-bar {
    background-color: #ffffff;
    border-radius: 2px;
    padding: 10px 15px;
    border: 2px solid #ee4d2d;
}
```

---

## 3. NAVIGATION TABS (Thanh danh mục: Áo Khoác Len, Bóng Đá...)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `display` | `flex` | Sắp xếp ngang |
| `justify-content` | `center` | Căn giữa |
| `gap` | `20px - 40px` | Khoảng cách giữa các tab |
| `font-size` | `14px` | Cỡ chữ |
| `color` | `#333333` | Màu chữ đen/xám đậm |
| `border-bottom` | `2px solid #ee4d2d` | Tab active có gạch dưới cam |
| `cursor` | `pointer` | Con trỏ tay khi hover |

```css
.nav-tabs {
    display: flex;
    justify-content: center;
    gap: 30px;
}

.nav-tab.active {
    color: #ee4d2d;
    border-bottom: 2px solid #ee4d2d;
}
```

---

## 4. PRODUCT CARDS (Thẻ sản phẩm)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `display` | `flex` hoặc `grid` | Layout dạng lưới |
| `grid-template-columns` | `repeat(5, 1fr)` | 5 cột sản phẩm |
| `background-color` | `#ffffff` | Nền trắng |
| `border-radius` | `0` hoặc `2px` | Góc vuông hoặc bo nhẹ |
| `box-shadow` | `0 1px 1px rgba(0,0,0,0.1)` | Đổ bóng nhẹ |
| `overflow` | `hidden` | Ẩn phần tràn |

```css
.product-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
}

.product-card {
    background-color: #ffffff;
    box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
    overflow: hidden;
}
```

---

## 5. PRODUCT IMAGE (Hình sản phẩm)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `width` | `100%` | Chiếm toàn bộ chiều rộng card |
| `height` | `auto` hoặc `200px` | Chiều cao tự động/cố định |
| `object-fit` | `cover` | Ảnh phủ đầy không méo |
| `aspect-ratio` | `1/1` | Tỉ lệ vuông |

```css
.product-image {
    width: 100%;
    aspect-ratio: 1/1;
    object-fit: cover;
}
```

---

## 6. PRODUCT PRICE (Giá sản phẩm)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `color` | `#ee4d2d` | Màu cam đỏ |
| `font-size` | `14px - 16px` | Cỡ chữ nổi bật |
| `font-weight` | `500` hoặc `bold` | Chữ đậm |

```css
.product-price {
    color: #ee4d2d;
    font-size: 16px;
    font-weight: 500;
}
```

---

## 7. BADGES/LABELS (Nhãn: TOP, Siêu Rẻ, Giao Hàng Nhanh)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `position` | `absolute` | Định vị tuyệt đối |
| `top` | `0` | Ở góc trên |
| `left` | `0` | Ở góc trái |
| `background-color` | `#ee4d2d` / `#d0011b` | Màu đỏ/cam |
| `color` | `#ffffff` | Chữ trắng |
| `padding` | `2px 5px` | Khoảng cách trong |
| `font-size` | `10px - 12px` | Cỡ chữ nhỏ |
| `z-index` | `1` | Nổi lên trên |

```css
.badge {
    position: absolute;
    top: 0;
    left: 0;
    background-color: #ee4d2d;
    color: #ffffff;
    padding: 2px 5px;
    font-size: 11px;
}
```

---

## 8. DISCOUNT TAG (Tag giảm giá: "Mua 2 & giảm 2%")

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `background-color` | `#00bfa5` hoặc `#26aa99` | Màu xanh ngọc |
| `color` | `#ffffff` | Chữ trắng |
| `font-size` | `10px` | Cỡ chữ nhỏ |
| `padding` | `1px 4px` | Khoảng cách trong |
| `border-radius` | `2px` | Bo góc nhẹ |

```css
.discount-tag {
    background-color: #00bfa5;
    color: #ffffff;
    font-size: 10px;
    padding: 1px 4px;
    border-radius: 2px;
}
```

---

## 9. RATING & SOLD (Đánh giá & Đã bán)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `color` | `#767676` | Màu xám |
| `font-size` | `12px` | Cỡ chữ nhỏ |
| `display` | `flex` | Sắp xếp ngang |
| `align-items` | `center` | Căn giữa theo chiều dọc |

```css
.product-meta {
    color: #767676;
    font-size: 12px;
    display: flex;
    align-items: center;
}
```

---

## 10. STAR RATING (Ngôi sao đánh giá)

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `color` | `#ffce3d` | Màu vàng sao |
| `font-size` | `10px - 12px` | Cỡ sao nhỏ |

```css
.star-rating {
    color: #ffce3d;
}
```

---

## 🎨 TỔNG HỢP BẢNG MÀU SHOPEE

| Mục đích | Mã màu |
|----------|--------|
| Primary (Cam chính) | `#ee4d2d` |
| Secondary (Đỏ đậm) | `#d0011b` |
| Text chính | `#333333` |
| Text phụ | `#767676` |
| Background | `#f5f5f5` |
| Card background | `#ffffff` |
| Discount badge | `#00bfa5` |
| Star rating | `#ffce3d` |

---

## 📐 LAYOUT CHUNG

| Thuộc tính | Giá trị | Mô tả |
|------------|---------|-------|
| `max-width` | `1200px` | Chiều rộng tối đa container |
| `margin` | `0 auto` | Căn giữa trang |
| `font-family` | `Roboto, Helvetica, Arial, sans-serif` | Font chữ |

```css
.container {
    max-width: 1200px;
    margin: 0 auto;
    font-family: Roboto, Helvetica, Arial, sans-serif;
}
```

