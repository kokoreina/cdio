# Hoàn thiện role admin + settings động

## 1) Backend
Trong thư mục `backend` chạy lại:

```bash
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

### Tài khoản admin mặc định
Backend sẽ tự tạo admin khi khởi động bằng biến trong `.env`:

```env
ADMIN_EMAIL="admin@docusync.local"
ADMIN_PASSWORD="Admin@123456"
ADMIN_FULL_NAME="System Admin"
```

Tài khoản này không thể tạo từ màn hình đăng ký thường.

## 2) Frontend
Trong thư mục gốc chạy lại:

```bash
npm install
npm run dev
```

## 3) Tính năng đã thêm
- Phân quyền `USER` / `ADMIN`
- Admin có tab **Quản lý tài khoản**
- Admin xem danh sách user
- Admin xem hoạt động của từng user
- Admin xóa tài khoản user thường
- Không cho xóa tài khoản admin
- Tự hiển thị đúng họ tên / email ở trang **Cài đặt**
- Header hiển thị tên và role của người đang đăng nhập
- Ghi log các hành động: đăng ký, đăng nhập, upload file, xóa file, tạo báo cáo, xóa user

## 4) API admin mới
- `GET /admin/users`
- `GET /admin/users/stats`
- `GET /admin/users/:id/activity`
- `DELETE /admin/users/:id`
