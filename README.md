# Backend Interview Handbook

Trang tài liệu phỏng vấn Backend bằng Markdown, build tự động thành GitHub Pages qua GitHub Actions.

## Cách publish

1. Tạo **public repository** trên GitHub (GitHub Free).
2. Upload toàn bộ file/thư mục trong project này lên **root của branch `main`** (không upload file ZIP nguyên khối).
3. Vào **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Vào **Actions**, chọn **Build and deploy interview handbook** và **Run workflow** nếu chưa chạy tự động.
5. Chờ job thành công, mở URL trong **Settings → Pages → Visit site**.

URL thường là `https://USERNAME.github.io/REPOSITORY/` với project repository.

## Cập nhật

Sửa hoặc thêm file `.md` trong `content/`, commit/push lên `main`. Workflow tự build và deploy. Dùng `##` cho từng câu hỏi. Markdown được chuyển thành HTML lúc build.

## Chạy local

`python -m pip install Markdown==3.7`

`python scripts/build.py`

`python -m http.server 8000 -d dist`

Mở `http://localhost:8000`.

**Lưu ý:** Nội dung Markdown được biên dịch thành HTML và hiển thị trực tiếp. Chỉ cho phép người đáng tin cậy sửa các file Markdown. Repository public và nội dung web đều công khai; không đưa secrets vào repo. Không cần encrypt JSON nếu mục đích là cho mọi người đọc.
