# MySQL & Database

## Index B-tree giúp gì cho truy vấn?

Index B-tree hỗ trợ tìm kiếm theo key, range scan và một số trường hợp sort. Index tăng chi phí ghi và dùng thêm bộ nhớ/dung lượng.

**Ví dụ:** Với `WHERE customer_id = ? AND created_at >= ?`, index `(customer_id, created_at)` thường phù hợp hơn index chỉ có `created_at`, tùy dữ liệu và execution plan.

**Cách kiểm tra:** Dùng `EXPLAIN` và đo trên dữ liệu thực tế.

## Optimistic lock và pessimistic lock khác nhau thế nào?

Optimistic locking kiểm tra version khi update, phù hợp xung đột thấp. Pessimistic locking khóa dữ liệu khi xử lý, phù hợp khi cần điều phối tranh chấp nhưng có nguy cơ blocking/deadlock.

**Ví dụ:** `UPDATE products SET stock=stock-1, version=version+1 WHERE id=10 AND version=7 AND stock>0`; nếu affected rows = 0 thì retry hoặc báo hết hàng/xung đột.
