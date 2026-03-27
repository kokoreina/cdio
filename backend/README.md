# DocuSync Backend (NestJS)

Backend này đã có sẵn:
- Đăng ký / đăng nhập bằng JWT
- Prisma + SQLite để chạy nhanh ở local
- Upload file `.doc` và `.docx`
- Lưu metadata file vào DB
- Danh sách file đã upload
- Xóa file
- Tạo báo cáo tổng hợp tối đa 3 file (bản nháp / placeholder)

## 1) Cài đặt

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

Backend mặc định chạy ở `http://localhost:3001`

## 2) API chính

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

### Documents
- `GET /documents`
- `POST /documents/upload`
- `DELETE /documents/:id`

### Reports
- `GET /reports`
- `POST /reports`

## 3) Ghi chú

Phần đọc nội dung `.doc/.docx` và AI summarization thật sự chưa được nối vào ở bản này.
Bản này tập trung đúng phần bạn yêu cầu trước: **auth + database + upload + nối FE với BE**.
