# DocuSync Backend

## Chạy dự án

```bash
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

## Tài khoản admin mặc định

Thông tin lấy từ file `.env`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_FULL_NAME`

Khi backend khởi động, hệ thống sẽ tự tạo tài khoản admin nếu chưa có.
Tài khoản này không thể tạo từ màn hình đăng ký thường.
