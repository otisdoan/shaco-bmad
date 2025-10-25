# Hướng dẫn Fix Product Detail Page

## Vấn đề
- Trang chi tiết sản phẩm đã được code xong
- Có thể hiển thị "Product Not Found" vì thiếu dữ liệu

## Nguyên nhân thường gặp

### 1. Chưa chạy database migrations
Supabase chưa có dữ liệu products.

**Fix:**
1. Vào Supabase Dashboard → SQL Editor
2. Chạy 3 files migration theo thứ tự:
   - `supabase/migrations/001_initial_schema.sql` (tạo tables)
   - `supabase/migrations/002_sample_data.sql` (tạo dữ liệu)
   - `supabase/migrations/003_add_product_images.sql` (thêm ảnh)

### 2. Products bị set is_active = false
**Fix:** Chạy SQL này:
```sql
UPDATE products SET is_active = true;
```

### 3. Missing .env.local
**Fix:** Tạo file `.env.local` trong root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Kiểm tra

Sau khi fix, truy cập:
- http://localhost:3000/categories → Xem có sản phẩm không
- Click vào 1 sản phẩm → Check xem detail page có load không

## Nếu vẫn lỗi

Check terminal logs khi click vào sản phẩm, sẽ thấy:
- `🔍 Fetching product with slug: ...` 
- `❌ Error fetching product: ...` (nếu có lỗi)
- `✅ Product found: ...` (nếu thành công)
