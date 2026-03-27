# Hướng dẫn nối Frontend với Backend

## 1) Chạy backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

## 2) Chạy frontend

```bash
cp .env.example .env
npm install
npm run dev
```

## 3) Backend endpoints frontend đang dùng

- `POST /auth/register`
- `POST /auth/login`
- `GET /documents`
- `POST /documents/upload`
- `DELETE /documents/:id`
- `POST /reports`

## 4) Luồng đã nối xong

- Đăng ký tài khoản thật
- Đăng nhập thật
- Lưu JWT vào localStorage
- Chặn route `/dashboard` nếu chưa login
- Upload `.doc` hoặc `.docx`
- Lấy danh sách file từ database
- Xóa file đã upload

## 5) Phần tiếp theo nên làm

- Đọc nội dung thật từ `.doc/.docx`
- Gọi AI để trích xuất thông tin quan trọng
- Sinh file báo cáo `.docx`
- Gộp tối đa 3 file thành 1 báo cáo hoàn chỉnh
